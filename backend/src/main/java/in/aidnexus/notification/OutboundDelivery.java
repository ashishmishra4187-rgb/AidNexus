package in.aidnexus.notification;

import in.aidnexus.common.Db;
import in.aidnexus.identity.IdentityService.RecoveryMail;
import java.net.URI;
import java.net.http.*;
import java.time.*;
import java.sql.Timestamp;
import java.util.*;
import java.util.concurrent.TimeUnit;
import org.apache.kafka.clients.producer.*;
import org.apache.kafka.common.serialization.StringSerializer;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.*;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionalEventListener;
import tools.jackson.databind.ObjectMapper;

@Component
@EnableAsync
public class OutboundDelivery {
    private final Db db;
    private final ObjectProvider<JavaMailSender> mail;
    private final ObjectMapper json;
    private final HttpClient client = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(3)).build();
    private KafkaProducer<String,String> producer;

    @Value("${aid.mail-from:aidnexus@localhost}") String from;
    @Value("${aid.sms-url:}") String smsUrl;
    @Value("${aid.sms-token:}") String smsToken;
    @Value("${aid.kafka:}") String brokers;

    public OutboundDelivery(Db db,ObjectProvider<JavaMailSender> mail,ObjectMapper json) {
        this.db = db;
        this.mail = mail;
        this.json = json;
    }

    private void email(String to,String subject,String body) {
        var msg = new SimpleMailMessage();
        msg.setFrom(from);
        msg.setTo(to);
        msg.setSubject(subject);
        msg.setText(body);
        mail.getObject().send(msg);
    }

    @Async
    @TransactionalEventListener
    public void recover(RecoveryMail event) {
        // Never write raw recovery tokens into the notification table or logs.
        try {
            email(event.email(),"AidNexus password reset",
                    "Your single-use reset token expires in 15 minutes.\n"+event.token()+
                    "\nIf you did not request this, ignore this email.");
        } catch (RuntimeException failure) {
            org.slf4j.LoggerFactory.getLogger(getClass()).warn("Password recovery mail failed. Check SMTP configuration.");
        }
    }

    public void enqueue(UUID recipient,UUID notification) {
        var row = db.one("select email,email_alerts,sms_number from accounts where id=?",recipient);
        String text = "AidNexus has a new update. Sign in to check your inbox.";
        if ((boolean)row.get("email_alerts")) add("MAIL",(String)row.get("email"),text);
        if (row.get("sms_number")!=null) add("SMS",(String)row.get("sms_number"),text);
        if (!brokers.isBlank()) add("KAFKA","aidnexus.notifications",
                json.writeValueAsString(Map.of("notificationId",notification,"recipientId",recipient)));
    }

    private void add(String kind,String destination,String body) {
        db.change("insert into outbound(id,kind,destination,body) values(?,?,?,?)",
                UUID.randomUUID(),kind,destination,body);
    }

    private void deliver(UUID id,String kind,String to,String body) throws Exception {
        switch (kind) {
            case "MAIL" -> email(to,"AidNexus update",body);
            case "SMS" -> {
                if (smsUrl.isBlank()) throw new IllegalStateException();
                var req = HttpRequest.newBuilder(URI.create(smsUrl)).timeout(Duration.ofSeconds(5))
                        .header("Content-Type","application/json").header("Idempotency-Key",id.toString());
                if (!smsToken.isBlank()) req.header("Authorization","Bearer "+smsToken);
                var payload = json.writeValueAsString(Map.of("to",to,"message",body));
                int status = client.send(req.POST(HttpRequest.BodyPublishers.ofString(payload)).build(),
                        HttpResponse.BodyHandlers.discarding()).statusCode();
                if (status/100!=2) throw new IllegalStateException();
            }
            case "KAFKA" -> {
                if (producer==null) producer = new KafkaProducer<>(Map.of("bootstrap.servers",brokers,
                        "max.block.ms",5000,"acks","all"),new StringSerializer(),new StringSerializer());
                producer.send(new ProducerRecord<>(to,id.toString(),body)).get(8,TimeUnit.SECONDS);
            }
            default -> throw new IllegalArgumentException();
        }
    }

    @jakarta.annotation.PreDestroy
    public void close() { if (producer!=null) producer.close(Duration.ofSeconds(3)); }

    @Scheduled(fixedDelay=2000)
    public void flush() {
        for (var item : db.list("select * from outbound where due_at<=current_timestamp and attempts<8 order by due_at limit 20")) {
            UUID id = (UUID)item.get("id");
            int attempts = (int)item.get("attempts");
            // Atomic claim allows another instance to recover work after a process crash.
            if (db.sql.update("""
                update outbound set due_at=?,attempts=attempts+1
                where id=? and attempts=? and due_at<=current_timestamp
                """,Timestamp.from(Instant.now().plusSeconds(90)),id,attempts)!=1) continue;
            try {
                deliver(id,(String)item.get("kind"),(String)item.get("destination"),(String)item.get("body"));
                db.sql.update("delete from outbound where id=?",id);
            } catch (Exception e) {
                if (e instanceof InterruptedException) Thread.currentThread().interrupt();
                db.sql.update("update outbound set due_at=? where id=?",
                        Timestamp.from(Instant.now().plusSeconds(5L<<attempts)),id);
            }
        }
    }
}

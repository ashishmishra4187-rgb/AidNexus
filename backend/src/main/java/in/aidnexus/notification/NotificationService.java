package in.aidnexus.notification;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.constraints.*;
import in.aidnexus.identity.Actor;
import in.aidnexus.config.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.transaction.event.TransactionalEventListener;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
@RestController
@RequestMapping("/api")
@Transactional
public class NotificationService {
    private final NotificationRepository notifications;
    private final Actor actor;
    private final ApplicationEventPublisher events;
    private final WebSocketConfig sockets;
    private final StringRedisTemplate redis;

    public NotificationService(NotificationRepository notifications, Actor actor, ApplicationEventPublisher events, WebSocketConfig sockets, StringRedisTemplate redis) {
        this.notifications = notifications;
        this.actor = actor;
        this.events = events;
        this.sockets = sockets;
        this.redis = redis;
    }

    @Value("${aid.redis}")
    private boolean shared;

    public record Changed(UUID recipient,String signal) {}

    public void position(UUID task,UUID requester,UUID provider) {
        var recipients = new java.util.HashSet<>(notifications.admins());
        recipients.add(requester);
        recipients.add(provider);
        recipients.forEach(id -> events.publishEvent(new Changed(id,"position:"+task)));
    }

    public void send(UUID recipient, String message) {
        notifications.add(recipient,message);
        events.publishEvent(new Changed(recipient,"inbox"));
    }

    public void admins(String message) { notifications.admins().forEach(id -> send(id,message)); }

    @TransactionalEventListener
    @Transactional(propagation=Propagation.NOT_SUPPORTED)
    public void publish(Changed event) {
        if (shared) {
            try {
                redis.convertAndSend(RedisConfig.CHANNEL,event.recipient()+":"+event.signal());
                return;
            } catch (org.springframework.dao.DataAccessException ignored) {
                // Inbox is durable and local clients can still refresh.
            }
        }
        sockets.refresh(event.recipient(),event.signal());
    }

    @GetMapping("/notifications")
    public List<Map<String,Object>> inbox() { return notifications.inbox(actor.id()); }

    @PostMapping("/notifications/ticket")
    public Map<String,String> ticket(@AuthenticationPrincipal Jwt jwt) {
        return Map.of("ticket",sockets.ticket(actor.id(),jwt.getExpiresAt(),jwt.getClaimAsString("sid")));
    }
}


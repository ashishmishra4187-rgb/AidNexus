package in.aidnexus.config;

import java.util.*;
import java.time.Instant;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.*;
import org.springframework.web.socket.config.annotation.*;
import org.springframework.web.socket.handler.TextWebSocketHandler;
import org.springframework.scheduling.annotation.*;

@Configuration
@EnableWebSocket
@EnableScheduling
public class WebSocketConfig extends TextWebSocketHandler implements WebSocketConfigurer {
    private final in.aidnexus.identity.Sessions logins;
    public WebSocketConfig(in.aidnexus.identity.Sessions logins) { this.logins = logins; }
    private record Ticket(UUID user, Instant deadline, Instant tokenExpiry, String sid) {}
    private final Map<String,Ticket> tickets = new ConcurrentHashMap<>();
    private final Map<WebSocketSession,Ticket> sessions = new ConcurrentHashMap<>();

    @Value("${aid.origin}")
    private String origin;

    public String ticket(UUID user, Instant tokenExpiry, String sid) {
        String key = UUID.randomUUID().toString();
        tickets.put(key,new Ticket(user,Instant.now().plusSeconds(30),tokenExpiry,sid));
        return key;
    }

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        registry.addHandler(this,"/ws").setAllowedOrigins(origin);
    }

    @Override
    public void afterConnectionEstablished(WebSocketSession session) throws Exception {
        String query = session.getUri().getQuery();
        Ticket ticket = query!=null && query.startsWith("ticket=") ? tickets.remove(query.substring(7)) : null;
        if (ticket==null || expired(ticket.deadline()) || expired(ticket.tokenExpiry()) || !logins.active(ticket.sid(),ticket.user()))
            session.close(CloseStatus.POLICY_VIOLATION);
        else sessions.put(session,ticket);
    }

    @Override
    public void afterConnectionClosed(WebSocketSession session, CloseStatus status) {
        sessions.remove(session);
    }

    private boolean expired(Instant at) { return !at.isAfter(Instant.now()); }

    @Scheduled(fixedDelay=30000)
    public void cleanup() {
        tickets.values().removeIf(t -> expired(t.deadline()));
        sessions.forEach((s,t) -> { if (expired(t.tokenExpiry()) || !logins.active(t.sid(),t.user())) disconnect(s); });
    }

    private void disconnect(WebSocketSession session) {
        sessions.remove(session);
        try { session.close(); } catch (java.io.IOException ignored) {}
    }

    public void refresh(UUID recipient, String signal) {
        sessions.forEach((s,t) -> {
            if (!t.user().equals(recipient) || expired(t.tokenExpiry())) return;
            if (!logins.active(t.sid(),t.user())) { disconnect(s); return; }
            try {
                synchronized(s) { s.sendMessage(new TextMessage(signal)); }
            } catch (Exception e) { disconnect(s); }
        });
    }
}

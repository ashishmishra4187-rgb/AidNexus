package in.aidnexus.config;

import java.util.UUID;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.*;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.listener.*;

@Configuration
@ConditionalOnProperty(name="aid.redis",havingValue="true")
public class RedisConfig {
    public static final String CHANNEL = "aidnexus.inbox";

    @Bean
    RedisMessageListenerContainer events(RedisConnectionFactory factory, WebSocketConfig sockets) {
        var container = new RedisMessageListenerContainer();
        container.setConnectionFactory(factory);
        container.addMessageListener((message,pattern) -> {
            String[] parts = new String(message.getBody(),java.nio.charset.StandardCharsets.UTF_8).split(":",2);
            sockets.refresh(UUID.fromString(parts[0]),parts.length==1?"inbox":parts[1]);
        },new ChannelTopic(CHANNEL));
        return container;
    }
}

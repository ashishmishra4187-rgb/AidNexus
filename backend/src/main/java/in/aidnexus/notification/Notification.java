package in.aidnexus.notification;

import java.time.Instant;
import java.util.UUID;

public record Notification(UUID id, UUID recipientId, String message, Instant createdAt) {}

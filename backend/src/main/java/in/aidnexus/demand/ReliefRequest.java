package in.aidnexus.demand;

import in.aidnexus.geography.Coordinates;
import java.time.Instant;
import java.util.UUID;

public record ReliefRequest(UUID id, UUID citizenId, UUID resourceId, int quantity,
                            int peopleAffected, Coordinates location, Urgency urgency,
                            RequestStatus status, Instant createdAt, String description) {}

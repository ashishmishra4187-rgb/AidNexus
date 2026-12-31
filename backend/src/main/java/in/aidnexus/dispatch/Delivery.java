package in.aidnexus.dispatch;

import java.util.UUID;

public record Delivery(UUID id, UUID allocationId, UUID volunteerId, UUID vehicleId,
                       Status status, int deliveredQuantity) {
    public enum Status { ASSIGNED, DISPATCHED, IN_TRANSIT, PARTIAL, DELIVERED, CONFIRMED, FAILED, CANCELLED }
}

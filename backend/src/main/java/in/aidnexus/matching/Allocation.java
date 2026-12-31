package in.aidnexus.matching;

import java.util.UUID;

public record Allocation(UUID id, UUID requestId, UUID warehouseId, int quantity, Status status) {
    public enum Status { RESERVED, APPROVED, ACCEPTED, RELEASED, ISSUED }
}

package in.aidnexus.dispatch;

import java.util.UUID;

public record Vehicle(UUID id, UUID organizationId, String registration, int capacityKg) {}

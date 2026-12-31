package in.aidnexus.organization;

import java.util.UUID;

public record Organization(UUID id, String name, UUID ownerId, boolean verified) {}

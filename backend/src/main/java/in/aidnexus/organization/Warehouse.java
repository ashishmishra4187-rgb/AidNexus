package in.aidnexus.organization;

import in.aidnexus.geography.Coordinates;
import java.util.UUID;

public record Warehouse(UUID id, UUID organizationId, String name, Coordinates location) {}

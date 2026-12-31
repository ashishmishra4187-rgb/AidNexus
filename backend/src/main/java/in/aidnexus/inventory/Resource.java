package in.aidnexus.inventory;

import java.util.UUID;

public record Resource(UUID id, String name, String unit, boolean reusable) {}

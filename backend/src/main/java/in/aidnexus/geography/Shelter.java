package in.aidnexus.geography;

import java.util.UUID;

public record Shelter(UUID id, String name, Coordinates location, int freeSpaces) {}

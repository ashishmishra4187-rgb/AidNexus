package in.aidnexus.geography;

import java.time.Instant;
import java.util.UUID;

public record RoadClosure(UUID id, String road, Coordinates location, Instant reportedAt) {}

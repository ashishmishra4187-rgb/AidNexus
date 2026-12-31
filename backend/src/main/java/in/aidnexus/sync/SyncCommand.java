package in.aidnexus.sync;

import in.aidnexus.dispatch.Delivery;
import java.time.Instant;
import java.util.UUID;
import jakarta.validation.constraints.*;

public record SyncCommand(@NotNull UUID operationId, @NotNull UUID deliveryId, @PositiveOrZero long expectedVersion,
                          @NotNull Delivery.Status status, @PositiveOrZero int deliveredQuantity,
                          @NotNull Instant recordedAt) {}

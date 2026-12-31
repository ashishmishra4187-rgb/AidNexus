package in.aidnexus.inventory;

import java.util.UUID;

public record Stock(UUID warehouseId, UUID resourceId, int onHand, int reserved) {
    public Stock {
        if (reserved < 0 || onHand < reserved) {
            throw new IllegalArgumentException("Invalid stock balance");
        }
    }

    public int available() { return onHand - reserved; }

    public Stock reserve(int quantity) {
        if (quantity <= 0 || quantity > available()) {
            throw new IllegalArgumentException("Invalid reservation quantity");
        }
        return new Stock(warehouseId, resourceId, onHand, reserved + quantity);
    }
}

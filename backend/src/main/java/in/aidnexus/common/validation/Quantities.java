package in.aidnexus.common.validation;

public final class Quantities {
    private Quantities() {}

    public static void requirePositive(int quantity) {
        if (quantity <= 0) throw new IllegalArgumentException("Quantity must be positive");
    }
}

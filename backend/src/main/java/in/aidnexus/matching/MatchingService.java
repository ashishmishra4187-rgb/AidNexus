package in.aidnexus.matching;

import in.aidnexus.common.exception.DomainException;
import in.aidnexus.common.validation.Quantities;
import in.aidnexus.geography.Coordinates;
import in.aidnexus.inventory.Stock;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;

@Service
public class MatchingService {
    public record Candidate(Stock stock, Coordinates location) {}
    public record Suggestion(UUID warehouseId, int quantity, double distanceKm) {}
    public record Plan(List<Suggestion> suggestions, int shortage) {
        public Plan { suggestions = List.copyOf(suggestions); }
    }

    // Pass only eligible warehouses and the outstanding, unreserved quantity.
    public Plan preview(UUID resourceId, int outstanding, Coordinates destination, List<Candidate> sources) {
        Quantities.requirePositive(outstanding);
        var seen = new HashSet<UUID>();
        var ranked = new ArrayList<Suggestion>();
        for (var source : sources) {
            Stock stock = source.stock();
            if (!resourceId.equals(stock.resourceId())) continue;
            if (!seen.add(stock.warehouseId())) throw new DomainException("Duplicate warehouse");
            if (stock.available() > 0) {
                ranked.add(new Suggestion(stock.warehouseId(), stock.available(),
                        destination.distanceKm(source.location())));
            }
        }
        ranked.sort(Comparator.comparingDouble(Suggestion::distanceKm).thenComparing(Suggestion::warehouseId));
        var result = new ArrayList<Suggestion>();
        for (var option : ranked) {
            int take = Math.min(outstanding, option.quantity());
            result.add(new Suggestion(option.warehouseId(), take, option.distanceKm()));
            outstanding -= take;
            if (outstanding == 0) break;
        }
        return new Plan(result, outstanding);
    }
}

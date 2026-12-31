package in.aidnexus.matching;

import in.aidnexus.geography.Coordinates;
import in.aidnexus.inventory.Stock;
import org.junit.jupiter.api.Test;

import java.util.*;

import static org.junit.jupiter.api.Assertions.*;

class PlannerComparisonTest {
    private static final UUID WATER = new UUID(0, 1);
    private static final List<String> TIERS = List.of("CRITICAL", "HIGH", "MEDIUM", "LOW");

    private Coordinates point(Random random) {
        return new Coordinates(28.5 + random.nextDouble() * 0.3, 77.0 + random.nextDouble() * 0.4);
    }

    private List<BatchPlanner.Need> scenario(int seed) {
        var random = new Random(seed);
        var warehouses = new ArrayList<MatchingService.Candidate>();
        for (int i = 0; i < 10; i++) {
            var stock = new Stock(new UUID(1, i), WATER, 300, 0);
            warehouses.add(new MatchingService.Candidate(stock, point(random)));
        }
        var needs = new ArrayList<BatchPlanner.Need>();
        for (int i = 0; i < 100; i++) {
            var open = warehouses.stream().filter(w -> random.nextDouble() >= 0.15).toList();
            needs.add(new BatchPlanner.Need(new UUID(2, i), TIERS.get(i % 4), 50, point(random), open));
        }
        // Give both algorithms exactly the same priority queue and feasible edges.
        needs.sort(Comparator.comparingInt(n -> TIERS.indexOf(n.urgency())));
        return needs;
    }

    private Map<UUID, MatchingService.Plan> greedy(List<BatchPlanner.Need> queue) {
        var service = new MatchingService();
        var plans = new LinkedHashMap<UUID, MatchingService.Plan>();
        Map<UUID,Integer> used = new HashMap<>();
        for (var need : queue) {
            var sources = need.candidates().stream().map(c -> {
                var site = c.stock().warehouseId();
                return new MatchingService.Candidate(
                        new Stock(site, WATER, c.stock().onHand(), used.getOrDefault(site, 0)), c.location());
            }).toList();
            var plan = service.preview(WATER, need.quantity(), need.destination(), sources);
            plans.put(need.id(), plan);
            plan.suggestions().forEach(s -> used.merge(s.warehouseId(), s.quantity(), Integer::sum));
        }
        return plans;
    }

    private static class Totals {
        int critical, served, shipments;
        double unitKm;
        void collect(List<BatchPlanner.Need> queue, Map<UUID, MatchingService.Plan> plans) {
            var used = new HashMap<UUID,Integer>();
            for (var need : queue) {
                var plan = plans.get(need.id());
                int assigned = 0;
                for (var suggestion : plan.suggestions()) {
                    var site = suggestion.warehouseId();
                    var stock = need.candidates().stream().filter(c -> c.stock().warehouseId().equals(site))
                            .findFirst().orElseThrow().stock();
                    assertTrue(suggestion.quantity() > 0);
                    assertTrue(used.merge(site, suggestion.quantity(), Integer::sum) <= stock.available());
                    unitKm += suggestion.distanceKm() * suggestion.quantity();
                    assigned += suggestion.quantity();
                    shipments++;
                }
                assertTrue(assigned <= need.quantity());
                assertEquals(need.quantity(), assigned + plan.shortage());
                served += assigned;
                if (need.urgency().equals("CRITICAL")) critical += assigned;
            }
        }

        void report(String label) {
            System.out.printf(Locale.ROOT, "%s: served=%d critical=%d unitKm=%.1f allocations=%d%n",
                    label, served, critical, unitKm, shipments);
        }
    }

    @Test
    void compareOnIdenticalSupplyAndBlockedPairs() {
        var nearest = new Totals();
        var batch = new Totals();
        for (int seed = 1; seed <= 10; seed++) {
            var queue = scenario(seed);
            nearest.collect(queue, greedy(queue));
            batch.collect(queue, new BatchPlanner().plan(queue));
        }
        nearest.report("Nearest");
        batch.report("Batch");
        assertTrue(batch.critical >= nearest.critical);
    }
}

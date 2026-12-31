package in.aidnexus.matching;

import com.google.ortools.Loader;
import com.google.ortools.graph.MinCostFlow;
import in.aidnexus.common.Db;
import in.aidnexus.geography.Coordinates;
import java.util.*;
import static in.aidnexus.matching.MatchingService.*;

final class BatchPlanner {
    record Need(UUID id, String urgency, int quantity, Coordinates destination, List<Candidate> candidates) {}
    private record Arc(int index, UUID site, double distance) {}

    // Solve urgency tiers separately so no distance saving can displace critical demand.
    Map<UUID,Plan> plan(List<Need> needs) {
        Loader.loadNativeLibraries();
        Map<UUID,Plan> plans = new LinkedHashMap<>();
        Map<UUID,Integer> remaining = new HashMap<>();
        for (String urgency : List.of("CRITICAL","HIGH","MEDIUM","LOW")) {
            var tier = needs.stream().filter(n -> urgency.equals(n.urgency())).toList();
            if (tier.isEmpty()) continue;
            var flow = new MinCostFlow();
            try {
                var nodes = new LinkedHashMap<UUID,Integer>();
                var arcs = new LinkedHashMap<UUID,List<Arc>>();
                long total = 0;
                for (int i=0;i<tier.size();i++) {
                    Need need = tier.get(i);
                    total += need.quantity();
                    int target = 2+i;
                    // Queue order gives older requests a small cost advantage within a tier.
                    flow.addArcWithCapacityAndUnitCost(target,1,need.quantity(),Math.min(i,100)*10L);
                    var edges = new ArrayList<Arc>();
                    arcs.put(need.id(),edges);
                    for (Candidate c : need.candidates()) {
                        UUID site = c.stock().warehouseId();
                        int available = remaining.computeIfAbsent(site,k -> c.stock().available());
                        if (available==0) continue;
                        int node = nodes.computeIfAbsent(site,k -> 2+tier.size()+nodes.size());
                        double km = need.destination().distanceKm(c.location());
                        int index = flow.addArcWithCapacityAndUnitCost(node,target,available,Math.round(km*1000));
                        edges.add(new Arc(index,site,km));
                    }
                }
                nodes.forEach((site,node)->flow.addArcWithCapacityAndUnitCost(0,node,remaining.get(site),0));
                flow.setNodeSupply(0,total);
                flow.setNodeSupply(1,-total);
                if (!nodes.isEmpty())
                    Db.require(flow.solveMaxFlowWithMinCost()==MinCostFlow.Status.OPTIMAL,"No optimal flow");
                for (Need need : tier) {
                    var suggestions = new ArrayList<Suggestion>();
                    int shortage = need.quantity();
                    for (var edge : arcs.get(need.id())) {
                        int quantity = Math.toIntExact(flow.getFlow(edge.index()));
                        if (quantity==0) continue;
                        shortage -= quantity;
                        remaining.merge(edge.site(),-quantity,Integer::sum);
                        suggestions.add(new Suggestion(edge.site(),quantity,edge.distance()));
                    }
                    plans.put(need.id(),new Plan(suggestions,shortage));
                }
            } finally {
                flow.delete();
            }
        }
        return plans;
    }
}

package in.aidnexus.geography;

import in.aidnexus.common.Db;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/routes")
public class RoutePlanner {
    public record Road(@NotNull Coordinates from, @NotNull Coordinates to,
                       @Positive int seconds, UUID closureId) {}
    public record Query(@NotNull Coordinates start, @NotNull Coordinates end,
                        @NotEmpty @Size(max=20000) List<@NotNull @Valid Road> roads) {}
    public record Route(long seconds,List<Coordinates> path) {}
    private record Visit(Coordinates at,long time) {}

    private final GeographyRepository geography;

    public RoutePlanner(GeographyRepository geography) { this.geography = geography; }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','VOLUNTEER','PROVIDER')")
    public Route route(@RequestBody @Valid Query query) {
        var closed = new HashSet<UUID>();
        geography.closures().forEach(row -> closed.add((UUID)row.get("id")));
        return fastest(query,closed);
    }

    // Road times and directed junctions are supplied by the map client.
    static Route fastest(Query query, Set<UUID> closed) {
        Map<Coordinates,List<Road>> graph = new HashMap<>();
        for (Road road : query.roads()) {
            if (road.closureId()!=null && closed.contains(road.closureId())) continue;
            graph.computeIfAbsent(road.from(),key -> new ArrayList<>()).add(road);
        }
        var times = new HashMap<Coordinates,Long>();
        var previous = new HashMap<Coordinates,Coordinates>();
        var queue = new PriorityQueue<>(Comparator.comparingLong(Visit::time));
        queue.add(new Visit(query.start(),0));
        times.put(query.start(),0L);
        while (!queue.isEmpty()) {
            var visit = queue.remove();
            if (visit.time()!=times.get(visit.at())) continue;
            if (visit.at().equals(query.end())) break;
            for (var road : graph.getOrDefault(visit.at(),List.of())) {
                long via = visit.time()+road.seconds();
                if (via>=times.getOrDefault(road.to(),Long.MAX_VALUE)) continue;
                times.put(road.to(),via);
                previous.put(road.to(),visit.at());
                queue.add(new Visit(road.to(),via));
            }
        }
        Db.require(times.containsKey(query.end()),"No open route");
        var path = new LinkedList<Coordinates>();
        for (Coordinates at=query.end();at!=null;at=previous.get(at)) path.addFirst(at);
        return new Route(times.get(query.end()),path);
    }
}

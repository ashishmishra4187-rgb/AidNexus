package in.aidnexus.geography;

import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;
import java.util.*;
import java.time.Duration;
import java.net.URI;
import java.net.http.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.JsonNode;

@RestController
public class RoadNetwork {
    private final Db db;
    private final Actor actor;
    private final ObjectMapper json;
    private final String endpoint;
    private final HttpClient http=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(2)).build();

    public RoadNetwork(Db db, Actor actor, ObjectMapper json,@Value("${OSRM_URL:}") String endpoint) {
        this.db=db;
        this.actor=actor;
        this.json=json;
        this.endpoint=endpoint;
    }

    @GetMapping("/api/deliveries/{id}/route")
    @PreAuthorize("hasAnyRole('ADMIN','VOLUNTEER','PROVIDER')")
    public JsonNode route(@PathVariable UUID id) {
        return plan(id, null);
    }

    @PostMapping("/api/deliveries/{id}/route")
    @PreAuthorize("hasRole('VOLUNTEER')")
    public JsonNode navigate(@PathVariable UUID id, @RequestBody Coordinates origin) {
        db.one("select id from deliveries where id=? and volunteer_id=? and status='IN_TRANSIT'", id, actor.id());
        return plan(id, origin);
    }

    private JsonNode plan(UUID id, Coordinates origin) {
        var row = db.one("""
            select w.lon as x,w.lat as y,r.lon,r.lat from deliveries d
            join allocations a on a.id=d.allocation_id join requests r on r.id=a.request_id
            join warehouses w on w.id=a.warehouse_id join organizations o on o.id=w.organization_id
            where d.id=? and (d.volunteer_id=? or o.owner_id=? or ?) and d.status in ('ASSIGNED','DISPATCHED','IN_TRANSIT')
            """,id,actor.id(),actor.id(),actor.admin());
        Db.require(db.list("""
            select c.id from closures c join blocked_routes b on b.closure_id=c.id
            join allocations a on a.warehouse_id=b.warehouse_id and a.request_id=b.request_id
            join deliveries d on d.allocation_id=a.id where d.id=? and c.active
            """,id).isEmpty(),"Route blocked");
        if (endpoint.isBlank()) throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,"Configure OSRM_URL");
        var uri=URI.create(endpoint+"/route/v1/driving/"+(origin==null ? row.get("x") : origin.longitude())+","+(origin==null ? row.get("y") : origin.latitude())+";"+
                row.get("lon")+","+row.get("lat")+"?overview=full&geometries=geojson&steps=true&alternatives=true&radiuses="+(origin==null ? "500;500" : "50;100"));
        try {
            var result=http.send(HttpRequest.newBuilder(uri).timeout(Duration.ofSeconds(6)).GET().build(),
                    HttpResponse.BodyHandlers.ofString());
            if (result.statusCode()==400) throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY);
            if (result.statusCode()!=200) throw new ResponseStatusException(HttpStatus.BAD_GATEWAY);
            var routes=json.readTree(result.body()).path("routes");
            var route=routes.path(0);
            if (!route.isObject()) throw new ResponseStatusException(HttpStatus.BAD_GATEWAY);
            var alternatives = json.createArrayNode();
            for (int i=1; i<routes.size() && i<=2; i++) alternatives.add(routes.get(i));
            ((tools.jackson.databind.node.ObjectNode)route).set("alternatives", alternatives);
            return route;
        } catch (java.io.IOException | InterruptedException failure) {
            if (failure instanceof InterruptedException) Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE);
        }
    }
}

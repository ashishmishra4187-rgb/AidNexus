package in.aidnexus.reporting;

import in.aidnexus.common.Db;
import in.aidnexus.common.response.PageResult;
import in.aidnexus.demand.Urgency;
import in.aidnexus.identity.Actor;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/search")
public class SearchApi {
    private final Db db;
    private final Actor actor;
    public SearchApi(Db db,Actor actor) { this.db=db; this.actor=actor; }

    public enum Collection { REQUESTS, DELIVERIES, ALLOCATIONS, STOCK, NOTIFICATIONS, USERS }

    @GetMapping("/{collection}")
    public PageResult<Map<String,Object>> search(@PathVariable Collection collection,
            @RequestParam(defaultValue="0") @Min(0) int page,
            @RequestParam(defaultValue="25") @Min(1) @Max(100) int size,
            @RequestParam(required=false) String status,
            @RequestParam(required=false) Urgency urgency,
            @RequestParam(required=false) UUID resourceId,
            @RequestParam(required=false) UUID warehouseId,
            @RequestParam(required=false) Instant since,
            @RequestParam(required=false) @Size(max=120) String text) {
        // The scope is inside each subquery so filters and totals cannot broaden access.
        var values = new ArrayList<Object>();
        values.add(actor.id());
        values.add(actor.admin());
        String base = switch (collection) {
            case REQUESTS -> "select * from requests where citizen_id=? or ?";
            case DELIVERIES -> """
                select d.*,a.warehouse_id,r.resource_id,r.urgency,r.created_at
                from deliveries d join allocations a on d.allocation_id=a.id
                join requests r on r.id=a.request_id where d.volunteer_id=? or ?
                """;
            case ALLOCATIONS -> {
                values.add(actor.id());
                yield """
                    select a.*,r.resource_id,r.urgency from allocations a join requests r on r.id=a.request_id
                    join warehouses w on w.id=a.warehouse_id join organizations o on o.id=w.organization_id
                    where o.owner_id=? or ? or r.citizen_id=?
                    """;
            }
            case STOCK -> """
                select s.*,s.on_hand-s.reserved as available,r.name from stock s
                join resources r on r.id=s.resource_id join warehouses w on w.id=s.warehouse_id
                join organizations o on o.id=w.organization_id where o.owner_id=? or ?
                """;
            case NOTIFICATIONS -> {
                values.removeLast();
                yield "select * from notifications where recipient_id=?";
            }
            case USERS -> {
                if (!actor.admin()) throw new org.springframework.security.access.AccessDeniedException("Admin only");
                values.clear();
                yield "select id,email,user_role as status from accounts";
            }
        };
        boolean work = Set.of(Collection.REQUESTS,Collection.DELIVERIES,Collection.ALLOCATIONS).contains(collection);
        String criteria = " from ("+base+") scoped where 1=1";
        if (status!=null) {
            check(work || collection==Collection.USERS);
            criteria+=" and status=?"; values.add(status.toUpperCase(Locale.ROOT));
        }
        if (urgency!=null) {
            check(work); criteria+=" and urgency=?"; values.add(urgency.name());
        }
        if (resourceId!=null) {
            check(work || collection==Collection.STOCK);
            criteria+=" and resource_id=?"; values.add(resourceId);
        }
        if (warehouseId!=null) {
            check(Set.of(Collection.DELIVERIES,Collection.ALLOCATIONS,Collection.STOCK).contains(collection));
            criteria+=" and warehouse_id=?"; values.add(warehouseId);
        }
        if (since!=null) {
            check(work || collection==Collection.NOTIFICATIONS);
            criteria+=" and created_at>=?"; values.add(java.sql.Timestamp.from(since));
        }
        if (text!=null) {
            String column = switch (collection) {
                case REQUESTS -> "description";
                case USERS -> "email";
                case NOTIFICATIONS -> "message";
                case STOCK -> "name";
                default -> throw new IllegalArgumentException();
            };
            criteria+=" and lower("+column+") like ?";
            values.add("%"+text.toLowerCase(Locale.ROOT)+"%");
        }
        long total=db.sql.queryForObject("select count(*)"+criteria,Long.class,values.toArray());
        String order=switch(collection) {
            case STOCK -> "warehouse_id,resource_id";
            case USERS -> "email,id";
            default -> "created_at desc,id";
        };
        values.add(size);
        values.add((long)page*size);
        return new PageResult<>(db.list("select *"+criteria+" order by "+order+" limit ? offset ?",values.toArray()),total);
    }

    private void check(boolean supported) {
        if (!supported) throw new IllegalArgumentException("Filter unavailable for this collection");
    }
}

package in.aidnexus.dispatch;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;

@Repository
public class DispatchRepository {
    private final Db db;

    public DispatchRepository(Db db) {
        this.db = db;
    }

    public void vehicle(Vehicle v, Actor actor) {
        actor.check(db.one("select owner_id from organizations where verified and id=?",v.organizationId()).get("owner_id"));
        db.change("insert into vehicles values(?,?,?,?)",v.id(),v.organizationId(),v.registration(),v.capacityKg());
    }

    public List<Map<String,Object>> vehicles(Actor actor) {
        return db.list("select v.* from vehicles v join organizations o on v.organization_id=o.id where owner_id=? or ?",
                actor.id(),actor.admin());
    }

    public void ensureUnassigned(UUID allocation) {
        Db.require(db.list("select id from deliveries where allocation_id=?",allocation).isEmpty(),"Already assigned");
    }

    public UUID assign(Map<String,Object> allocation, UUID volunteer, UUID vehicle) {
        db.one("select id from accounts where id=? and user_role='VOLUNTEER' for update",volunteer);
        var truck = db.one("select * from vehicles where id=? and organization_id=? for update",vehicle,allocation.get("organization_id"));
        long grams = db.sql.queryForObject("select grams from resources where id=?",Integer.class,allocation.get("resource_id"));
        Db.require(grams*(int)allocation.get("quantity")<=1000L*(int)truck.get("capacity_kg"),"Vehicle capacity exceeded");
        var busy = db.list("""
            select volunteer_id,vehicle_id from deliveries where (vehicle_id=? or volunteer_id=?)
            and status in ('ASSIGNED','DISPATCHED','IN_TRANSIT')
            """,vehicle,volunteer);
        Db.require(busy.stream().noneMatch(row -> volunteer.equals(row.get("volunteer_id"))),"Volunteer busy");
        Db.require(busy.isEmpty(),"Vehicle busy");
        UUID id = UUID.randomUUID();
        db.change("insert into deliveries(id,allocation_id,volunteer_id,vehicle_id,status) values(?,?,?,?,'ASSIGNED')",
                id,allocation.get("id"),volunteer,vehicle);
        return id;
    }

    public List<Map<String,Object>> tasks(Actor actor) {
        return db.list("""
            select d.*,a.quantity,a.warehouse_id,r.resource_id,r.lat,r.lon,w.lat as pickup_lat,w.lon as pickup_lon,
            exists(select 1 from blocked_routes b join closures c on b.closure_id=c.id
            where c.active and b.request_id=r.id and b.warehouse_id=w.id) as blocked
            from deliveries d join allocations a on a.id=d.allocation_id join requests r on r.id=a.request_id
            join warehouses w on w.id=a.warehouse_id where d.volunteer_id=? or ?
            """,actor.id(),actor.admin());
    }

    public UUID allocation(UUID id) {
        return (UUID)db.one("select allocation_id from deliveries where id=?",id).get("allocation_id");
    }

    public Map<String,Object> lock(UUID id) {
        return db.one("select * from deliveries where id=? for update",id);
    }

    public void update(UUID id, long version, Delivery.Status status, int quantity) {
        db.change("update deliveries set status=?,delivered_quantity=?,version=version+1 where id=? and version=?",
                status.name(),quantity,id,version);
        if (status!=Delivery.Status.IN_TRANSIT)
            db.sql.update("delete from positions where delivery_id=?",id);
    }

    public void complete(UUID request) {
        db.sql.update("""
            update requests set status='CONFIRMED' where id=? and quantity=(
            select sum(d.delivered_quantity) from deliveries d join allocations a on d.allocation_id=a.id
            where a.request_id=? and d.status='CONFIRMED')
            """,request,request);
    }

    public void restore(UUID id, Map<String,Object> a) {
        var delivery = lock(id);
        int issued = (int)a.get("quantity");
        int delivered = (int)delivery.get("delivered_quantity");
        int received = issued == delivered ? issued : issued - delivered;
        Db.require(received > 0 && received <= issued, "Invalid returned quantity");
        db.change("""
            update deliveries set returned=true,version=version+1 where id=? and returned=false
            and (status='FAILED' or (status='CONFIRMED' and (delivered_quantity < ? or exists(select 1 from resources where id=? and reusable))))
            """,id,issued,a.get("resource_id"));
        db.change("update stock set on_hand=on_hand+? where warehouse_id=? and resource_id=?",
                received,a.get("warehouse_id"),a.get("resource_id"));
    }
}

package in.aidnexus.demand;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;

@Repository
public class RequestRepository {
    private final Db db;

    public RequestRepository(Db db) {
        this.db = db;
    }

    public UUID save(ReliefRequest r) {
        db.change("""
            insert into requests(id,citizen_id,resource_id,quantity,people,lat,lon,urgency,status,description)
            values(?,?,?,?,?,?,?,?,?,?)
            """,r.id(),r.citizenId(),r.resourceId(),r.quantity(),r.peopleAffected(),r.location().latitude(),
                r.location().longitude(),r.urgency().name(),r.status().name(),r.description());
        return r.id();
    }

    public List<Map<String,Object>> queue(Actor actor) {
        return db.list("""
            select r.*,coalesce((select sum(d.delivered_quantity) from allocations a
              join deliveries d on d.allocation_id=a.id where a.request_id=r.id and d.status='CONFIRMED'),0) as confirmed
            from requests r where citizen_id=? or ?
            order by case urgency when 'CRITICAL' then 1 when 'HIGH' then 2 when 'MEDIUM' then 3 else 4 end,
            created_at,people desc
            """,actor.id(),actor.admin());
    }

    public UUID review(UUID id, RequestStatus status, Actor actor) {
        var row = db.one("select * from requests where id=? for update",id);
        UUID owner = (UUID)row.get("citizen_id");
        actor.check(owner);
        Db.require("REQUESTED".equals(row.get("status")) || (status==RequestStatus.CANCELLED
                && "VERIFIED".equals(row.get("status")) && db.list(
                "select id from allocations where request_id=? and status<>'RELEASED'",id).isEmpty()),"Invalid transition");
        db.change("update requests set status=? where id=?",status.name(),id);
        return owner;
    }
}


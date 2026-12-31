package in.aidnexus.matching;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;
import in.aidnexus.geography.Coordinates;
import in.aidnexus.inventory.Stock;

@Repository
public class AllocationRepository {
    @org.springframework.beans.factory.annotation.Value("${aid.hold-minutes:30}")
    private int holdMinutes;

    public boolean expired(Map<String,Object> row) {
        Object deadline = row.get("expires_at");
        if (deadline == null) return false;
        var instant = deadline instanceof java.time.OffsetDateTime t ? t.toInstant()
                : ((java.sql.Timestamp)deadline).toInstant();
        return !instant.isAfter(java.time.Instant.now());
    }

    public List<UUID> due() {
        return db.sql.queryForList("""
            select id from allocations where status in ('RESERVED','APPROVED')
              and expires_at<=current_timestamp order by expires_at limit 100
            """,UUID.class);
    }
    private final Db db;

    public AllocationRepository(Db db) {
        this.db = db;
    }

    public Map<String,Object> lockRequest(UUID id) {
        return db.one("select * from requests where id=? and status='VERIFIED' for update",id);
    }

    public List<Map<String,Object>> queue(UUID resource) {
        return db.list("""
            select * from requests where resource_id=? and status='VERIFIED'
            order by case urgency when 'CRITICAL' then 1 when 'HIGH' then 2 when 'MEDIUM' then 3 else 4 end,
            created_at,people desc,id for update
            """,resource);
    }

    public UUID split(UUID id,int quantity) {
        var row = lock(id);
        Db.require("RESERVED".equals(row.get("status")) && !expired(row) && quantity < (int)row.get("quantity"),"Invalid split");
        db.change("update allocations set quantity=quantity-? where id=?",quantity,id);
        UUID part = UUID.randomUUID();
        add(new Allocation(part,(UUID)row.get("request_id"),(UUID)row.get("warehouse_id"),
                quantity,Allocation.Status.RESERVED));
        db.change("update allocations set expires_at=? where id=?",row.get("expires_at"),part);
        return part;
    }

    public int committed(UUID id) {
        return db.sql.queryForObject("""
            select coalesce(sum(case when d.status='CONFIRMED' then d.delivered_quantity
              when d.status='FAILED' then 0 else a.quantity end),0)
            from allocations a left join deliveries d on a.id=d.allocation_id
            where a.request_id=? and a.status<>'RELEASED'
            """,Integer.class,id);
    }

    public List<MatchingService.Candidate> candidates(UUID request, UUID resource) {
        return db.sql.query("""
            select s.*,w.lat,w.lon from stock s join warehouses w on w.id=s.warehouse_id
            join organizations o on o.id=w.organization_id
            where resource_id=? and o.verified=true and on_hand>reserved and not exists (
                select 1 from blocked_routes b join closures c on b.closure_id=c.id
                where c.active and b.warehouse_id=w.id and b.request_id=?)
            """,(rs,i)->new MatchingService.Candidate(new Stock(rs.getObject("warehouse_id",UUID.class),
                resource,rs.getInt("on_hand"),rs.getInt("reserved")),
                new Coordinates(rs.getDouble("lat"),rs.getDouble("lon"))),resource,request);
    }

    public void add(Allocation a) {
        db.change("insert into allocations(id,request_id,warehouse_id,quantity,status,expires_at) values(?,?,?,?,?,?)",
                a.id(),a.requestId(),a.warehouseId(),a.quantity(),a.status().name(),
                java.sql.Timestamp.from(java.time.Instant.now().plusSeconds(60L*Math.max(1,holdMinutes))));
    }

    public Map<String,Object> lock(UUID id) {
        return db.one("""
            select a.*,o.owner_id,w.organization_id,r.resource_id,r.citizen_id from allocations a
            join warehouses w on w.id=a.warehouse_id join organizations o on o.id=w.organization_id
            join requests r on r.id=a.request_id where a.id=? for update
            """,id);
    }

    public void transition(UUID id,String state) {
        db.change("update allocations set status=? where id=?",state,id);
        if (state.equals("ACCEPTED")) db.change("update allocations set expires_at=null where id=?",id);
    }

    public void ensureOpen(UUID id) {
        Db.require(db.list("""
            select b.closure_id from blocked_routes b join closures c on c.id=b.closure_id
            join allocations a on a.warehouse_id=b.warehouse_id and a.request_id=b.request_id
            where a.id=? and c.active
            """,id).isEmpty(),"Blocked route");
    }

    public List<Map<String,Object>> list(Actor actor) {
        return db.list("""
            select a.*,r.public_ref as request_ref,r.resource_id,d.id as delivery_id,d.version as delivery_version,
                   d.status as delivery_status,d.delivered_quantity,
                   exists(select 1 from blocked_routes b join closures c on c.id=b.closure_id
                     where c.active and b.request_id=a.request_id and b.warehouse_id=a.warehouse_id) as blocked
            from allocations a join warehouses w on w.id=a.warehouse_id
            join organizations o on o.id=w.organization_id join requests r on r.id=a.request_id
            left join deliveries d on d.allocation_id=a.id
            where o.owner_id=? or r.citizen_id=? or ?
            """,actor.id(),actor.id(),actor.admin());
    }

    public void release(UUID id) {
        db.change("update allocations set status='RELEASED' where id=?",id);
        db.sql.update("update deliveries set status='CANCELLED',version=version+1 where allocation_id=? and status='ASSIGNED'",id);
    }
}


package in.aidnexus.dispatch;

import in.aidnexus.common.Db;
import in.aidnexus.geography.Coordinates;
import in.aidnexus.identity.Actor;
import in.aidnexus.notification.NotificationService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.*;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/deliveries/{id}/position")
@Transactional
public class TrackingApi {
    private final Db db;
    private final Actor actor;
    private final NotificationService alerts;

    public TrackingApi(Db db, Actor actor, NotificationService alerts) {
        this.db=db;
        this.actor=actor;
        this.alerts=alerts;
    }

    public record Fix(@NotNull Coordinates location, @NotNull Instant recordedAt) {}

    @PutMapping
    public void update(@PathVariable UUID id, @Valid @RequestBody Fix fix) {
        var task = db.one("""
            select d.volunteer_id,r.citizen_id,o.owner_id from deliveries d
            join allocations a on a.id=d.allocation_id join requests r on r.id=a.request_id
            join warehouses w on w.id=a.warehouse_id join organizations o on o.id=w.organization_id
            where d.id=? and d.status='IN_TRANSIT' for update
            """,id);
        if (!actor.id().equals(task.get("volunteer_id")))
            throw new org.springframework.security.access.AccessDeniedException("Assigned volunteer only");
        var now=Instant.now();
        Db.require(fix.recordedAt().isAfter(now.minusSeconds(300)) && !fix.recordedAt().isAfter(now.plusSeconds(15)),
                "Stale or future reading");
        var time=Timestamp.from(fix.recordedAt().truncatedTo(java.time.temporal.ChronoUnit.MICROS));
        if (db.list("select delivery_id from positions where delivery_id=?",id).isEmpty())
            db.change("insert into positions values(?,?,?,?)",id,fix.location().latitude(),fix.location().longitude(),time);
        else
            db.change("update positions set lat=?,lon=?,recorded_at=? where delivery_id=? and recorded_at<?",
                    fix.location().latitude(),fix.location().longitude(),time,id,time);
        alerts.position(id,(UUID)task.get("citizen_id"),(UUID)task.get("owner_id"));
    }

    @GetMapping
    public Map<String,Object> latest(@PathVariable UUID id) {
        return db.one("""
            select p.* from positions p join deliveries d on d.id=p.delivery_id
            join allocations a on a.id=d.allocation_id join requests r on r.id=a.request_id
            join warehouses w on w.id=a.warehouse_id join organizations o on o.id=w.organization_id
            where d.id=? and d.status='IN_TRANSIT' and p.recorded_at>=?
            and (d.volunteer_id=? or r.citizen_id=? or o.owner_id=? or ?)
            """,id,Timestamp.from(Instant.now().minusSeconds(300)),actor.id(),actor.id(),actor.id(),actor.admin());
    }

    @org.springframework.scheduling.annotation.Scheduled(fixedDelay=60000)
    public void prune() {
        db.sql.update("delete from positions where recorded_at<?",Timestamp.from(Instant.now().minusSeconds(300)));
    }
}

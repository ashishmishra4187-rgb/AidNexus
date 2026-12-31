package in.aidnexus.reporting;

import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
public class AuditLog {
    private final Db db;
    private final Actor actor;

    public AuditLog(Db db, Actor actor) {
        this.db = db;
        this.actor = actor;
    }

    public void record(UUID subject, String action) {
        db.change("insert into audit_events(id,actor_id,action_name,subject_id) values(?,?,?,?)",
                UUID.randomUUID(),actor.id(),action,subject);
    }

    @GetMapping("/api/audit/{subject}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Map<String,Object>> history(@PathVariable UUID subject) {
        return db.list("select * from audit_events where subject_id=? order by recorded_at",subject);
    }
}

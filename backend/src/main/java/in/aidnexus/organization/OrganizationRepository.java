package in.aidnexus.organization;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;

@Repository
public class OrganizationRepository {
    private final Db db;

    public OrganizationRepository(Db db) {
        this.db = db;
    }

    public UUID register(String name, UUID owner) {
        // Serialize concurrent submissions for this provider, including requests from other tabs.
        db.one("select id from accounts where id=? for update", owner);
        String display = name.strip().replaceAll("(?U)\\s+", " ");
        Db.require(!display.isBlank(), "Organization name required");
        for (var row : db.list("select id,name from organizations where owner_id=? order by verified desc,id", owner)) {
            if (key(display).equals(key((String) row.get("name")))) return (UUID) row.get("id");
        }
        UUID id = UUID.randomUUID();
        db.change("insert into organizations(id,name,owner_id) values(?,?,?)",id,display,owner);
        return id;
    }

    private static String key(String name) {
        return name.replaceAll("(?U)\\s+", " ").trim().toLowerCase(java.util.Locale.ROOT);
    }

    public void verify(UUID id) {
        db.change("update organizations set verified=true where id=?",id);
    }

    public Object owner(UUID id) {
        return db.one("select owner_id from organizations where id=? and verified=true",id).get("owner_id");
    }

    public Warehouse add(Warehouse w) {
        db.change("insert into warehouses values(?,?,?,?,?)",w.id(),w.organizationId(),w.name(),
                w.location().latitude(),w.location().longitude());
        return w;
    }

    public List<Map<String,Object>> list(Actor actor) {
        // Keep all verified IDs because warehouses may reference them. Suppress legacy pending repeats.
        var rows = db.list("select * from organizations where owner_id=? or ? order by verified desc,id",actor.id(),actor.admin());
        var seen = new java.util.HashSet<String>();
        var visible = new java.util.ArrayList<Map<String,Object>>();
        for (var row : rows) {
            String identity = row.get("owner_id") + ":" + key((String) row.get("name"));
            if (seen.add(identity) || Boolean.TRUE.equals(row.get("verified"))) visible.add(row);
        }
        return visible;
    }

    public List<Map<String,Object>> sites() {
        return db.list("select * from warehouses");
    }
}


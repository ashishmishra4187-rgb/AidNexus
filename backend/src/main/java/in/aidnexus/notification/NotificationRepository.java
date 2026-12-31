package in.aidnexus.notification;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;

@Repository
public class NotificationRepository {
    private final Db db;

    private final OutboundDelivery outbound;

    public NotificationRepository(Db db, OutboundDelivery outbound) {
        this.db = db;
        this.outbound = outbound;
    }

    public void add(UUID recipient, String message) {
        UUID id = UUID.randomUUID();
        db.change("insert into notifications(id,recipient_id,message) values(?,?,?)",id,recipient,message);
        outbound.enqueue(recipient,id);
    }

    public List<UUID> admins() {
        return db.sql.queryForList("select id from accounts where user_role='ADMIN'",UUID.class);
    }

    public List<Map<String,Object>> inbox(UUID user) {
        var rows = db.list("select * from notifications where recipient_id=? order by created_at desc limit 200",user);
        var pattern = java.util.regex.Pattern.compile("[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}");
        var ids = new java.util.HashMap<UUID, List<Map<String,Object>>>();
        for (var row : rows) {
            var match = pattern.matcher((String) row.get("message"));
            if (match.find()) ids.computeIfAbsent(UUID.fromString(match.group()), key -> new java.util.ArrayList<>()).add(row);
        }
        if (ids.isEmpty()) return rows;
        var marks = String.join(",", java.util.Collections.nCopies(ids.size(), "?"));
        for (String table : List.of("requests", "allocations", "deliveries")) {
            for (var record : db.list("select id,public_ref from " + table + " where id in (" + marks + ")", ids.keySet().toArray())) {
                for (var row : ids.get(record.get("id"))) row.put("public_ref",record.get("public_ref"));
            }
        }
        return rows;
    }
}


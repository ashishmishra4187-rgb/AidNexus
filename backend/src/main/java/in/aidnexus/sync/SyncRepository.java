package in.aidnexus.sync;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;

@Repository
public class SyncRepository {
    private final Db db;

    public SyncRepository(Db db) {
        this.db = db;
    }

    public List<Map<String,Object>> previous(UUID actor, UUID operation) {
        // Serialize retries by actor, including the first submission of a new key.
        db.one("select id from accounts where id=? for update",actor);
        return db.list("select payload,result from operations where actor_id=? and operation_id=?",actor,operation);
    }

    public void record(UUID actor, UUID operation, String payload, String result) {
        db.change("insert into operations values(?,?,?,?)",actor,operation,payload,result);
    }
}

package in.aidnexus.inventory;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;

@Repository
public class InventoryRepository {
    private final Db db;

    public InventoryRepository(Db db) {
        this.db = db;
    }

    public UUID create(Resource r, int grams) {
        db.change("insert into resources values(?,?,?,?,?)",r.id(),r.name(),r.unit(),r.reusable(),grams);
        return r.id();
    }

    public List<Map<String,Object>> catalog() { return db.list("select * from resources"); }

    public void receive(Actor actor, UUID site, UUID resource, int quantity) {
        actor.check(db.one("""
            select owner_id from organizations o join warehouses w on w.organization_id=o.id
            where w.id=? and o.verified=true for update
            """,site).get("owner_id"));
        if (db.sql.update("update stock set on_hand=on_hand+? where warehouse_id=? and resource_id=?",
                quantity,site,resource)==0)
            db.change("insert into stock values(?,?,?,0)",site,resource,quantity);
    }

    public List<Map<String,Object>> stock(Actor actor) {
        return db.list("""
            select s.*,on_hand-reserved as available,w.lat,w.lon from stock s
            join warehouses w on s.warehouse_id=w.id join organizations o on o.id=w.organization_id
            where o.owner_id=? or ?
            """,actor.id(),actor.admin());
    }

    public void reserve(UUID site, UUID resource, int quantity) {
        db.change("""
            update stock set reserved=reserved+? where warehouse_id=? and resource_id=? and on_hand-reserved>=?
            """,quantity,site,resource,quantity);
    }

    public void settle(UUID site, UUID resource, int quantity, boolean issue) {
        db.change("update stock set reserved=reserved-?,on_hand=on_hand-? where warehouse_id=? and resource_id=?",
                quantity,issue?quantity:0,site,resource);
    }
}


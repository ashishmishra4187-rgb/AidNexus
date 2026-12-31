package in.aidnexus.identity;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;

@Repository
public class IdentityRepository {
    private final Db db;

    public IdentityRepository(Db db) {
        this.db = db;
    }

    public UUID create(String email, String hash, Role role, String fullName) {
        UUID id = UUID.randomUUID();
        db.change("insert into accounts(id,email,password_hash,user_role,full_name) values(?,?,?,?,?)", id, email, hash, role.name(), fullName);
        return id;
    }

    public List<Map<String,Object>> byEmail(String email) {
        return db.list("select * from accounts where email=? for update", email);
    }

    public Map<String,Object> profile(UUID id) {
        return db.one("select id,email,user_role,full_name,requested_role,application_status from accounts where id=?", id);
    }

    public List<Map<String,Object>> users() {
        return db.list("select id,email,user_role,full_name,requested_role,application_status from accounts order by email");
    }

    public void updateName(UUID id, String name) {
        db.change("update accounts set full_name=? where id=?", name, id);
    }

    public void preferences(UUID account,boolean email,String phone) {
        db.change("update accounts set email_alerts=?,sms_number=? where id=?",email,phone,account);
    }


    public void apply(UUID id, Role role) {
        Db.require(role == Role.PROVIDER || role == Role.VOLUNTEER, "Invalid application role");
        db.change("update accounts set requested_role=?, application_status='PENDING' where id=? and user_role='CITIZEN' and application_status is null", role.name(), id);
    }

    public Role review(UUID id, boolean approve) {
        var row = db.one("select requested_role,application_status,user_role from accounts where id=? for update", id);
        Db.require("CITIZEN".equals(row.get("user_role")) && "PENDING".equals(row.get("application_status")), "No pending application");
        Role role = Role.valueOf((String)row.get("requested_role"));
        db.change("update accounts set user_role=?,application_status=? where id=?",
                approve ? role.name() : "CITIZEN", approve ? "APPROVED" : "REJECTED", id);
        return role;
    }

    public void promote(UUID id, Role role) {
        Db.require(role == Role.PROVIDER || role == Role.VOLUNTEER, "Only field roles can be granted");
        db.change("update accounts set user_role=? where id=? and user_role='CITIZEN' and application_status is null", role.name(), id);
    }
}


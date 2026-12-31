package in.aidnexus.identity;

import in.aidnexus.common.Db;
import java.util.*;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.time.*;
import java.sql.Timestamp;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.scheduling.annotation.Scheduled;

@Service
public class Sessions {
    private final Db db;
    private final JwtEncoder encoder;
    private final SecureRandom random = new SecureRandom();

    public Sessions(Db db, JwtEncoder encoder) {
        this.db = db;
        this.encoder = encoder;
    }

    static String digest(String value) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256")
                    .digest(value.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }

    private String secret() {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    public String startApproval(UUID account) {
        String ticket = secret();
        db.change("insert into approval_tickets(account_id,ticket_hash,expires_at) values(?,?,?)",
                account, digest(ticket), Timestamp.from(Instant.now().plus(Duration.ofHours(48))));
        return ticket;
    }

    public Map<String,String> checkApproval(String ticket) {
        String hash = digest(ticket);
        var rows = db.list("""
            select a.id,a.user_role,a.application_status from accounts a
            join approval_tickets t on a.id=t.account_id
            where t.ticket_hash=? and t.expires_at>current_timestamp for update
            """, hash);
        if (rows.isEmpty()) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        var account = rows.getFirst();
        if ("PENDING".equals(account.get("application_status"))) return Map.of("status","PENDING");
        if (db.sql.update("delete from approval_tickets where ticket_hash=?",hash)!=1)
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        if (!"APPROVED".equals(account.get("application_status")) ||
                !Set.of("VOLUNTEER","PROVIDER").contains(account.get("user_role")))
            return Map.of("status","REJECTED");
        return issue(account);
    }

    public boolean active(String session, UUID user) {
        return session != null && !db.list("""
            select id from login_sessions where id=? and account_id=? and expires_at>current_timestamp
            """,UUID.fromString(session),user).isEmpty();
    }

    public Map<String,String> issue(Map<String,Object> account) {
        UUID sid = UUID.randomUUID();
        String refresh = secret();
        var now = Instant.now();
        db.change("insert into login_sessions values(?,?,?,?)",sid,account.get("id"),digest(refresh),
                Timestamp.from(now.plus(Duration.ofDays(7))));
        var claims = JwtClaimsSet.builder().issuer("AidNexus").subject(account.get("id").toString())
                .issuedAt(now).expiresAt(now.plusSeconds(1800)).claim("role",account.get("user_role"))
                .claim("sid",sid.toString()).build();
        var header = JwsHeader.with(MacAlgorithm.HS256).build();
        return Map.of("token",encoder.encode(JwtEncoderParameters.from(header,claims)).getTokenValue(),
                "refreshToken",refresh);
    }

    public Map<String,String> rotate(String refresh) {
        var rows = db.list("""
            select a.id,a.user_role from accounts a join login_sessions s on a.id=s.account_id
            where s.refresh_hash=? and s.expires_at>current_timestamp for update
            """,digest(refresh));
        if (rows.isEmpty() || db.sql.update("delete from login_sessions where refresh_hash=?",digest(refresh))!=1)
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        return issue(rows.getFirst());
    }

    public void logout(String sid) {
        db.sql.update("delete from login_sessions where id=?",UUID.fromString(sid));
    }

    public void revoke(UUID user) {
        db.sql.update("delete from login_sessions where account_id=?",user);
    }

    public String resetToken(UUID user) {
        String token = secret();
        db.sql.update("delete from recovery where account_id=?",user);
        db.change("insert into recovery values(?,?,?)",user,digest(token),Timestamp.from(Instant.now().plusSeconds(900)));
        return token;
    }

    public void changePassword(String token,String hash) {
        var rows = db.list("""
            select a.id from accounts a join recovery r on r.account_id=a.id
            where token_hash=? and expires_at>current_timestamp for update
            """,digest(token));
        if (rows.isEmpty() || db.sql.update("delete from recovery where token_hash=?",digest(token))!=1)
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        UUID user = (UUID)rows.getFirst().get("id");
        db.change("update accounts set password_hash=? where id=?",hash,user);
        revoke(user);
        db.sql.update("delete from approval_tickets where account_id=?",user);
    }

    @Scheduled(fixedDelay=3600000)
    public void prune() {
        db.sql.update("delete from approval_tickets where expires_at<=current_timestamp");
        db.sql.update("delete from login_sessions where expires_at<=current_timestamp");
        db.sql.update("delete from recovery where expires_at<=current_timestamp");
    }
}

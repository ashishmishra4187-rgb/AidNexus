package in.aidnexus.reporting;

import in.aidnexus.common.Db;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.CacheControl;
import java.time.Duration;

@RestController
public class ImpactApi {
    private final Db db;
    public ImpactApi(Db db) { this.db = db; }

    public record Impact(long people, long trips, long confirmed, long open, long closed) {}

    @GetMapping("/api/impact")
    public ResponseEntity<Impact> impact() {
        var totals = db.sql.queryForObject("""
            select coalesce(sum(case when status='CONFIRMED' then cast(people as bigint) else 0 end),0),
              (select count(*) from deliveries where status='CONFIRMED'),
              count(case when status='CONFIRMED' then 1 end),
              count(case when status in ('REQUESTED','VERIFIED') then 1 end),
              count(case when status in ('REJECTED','CANCELLED') then 1 end)
            from requests
            """, (rs, row) -> new Impact(rs.getLong(1),rs.getLong(2),rs.getLong(3),rs.getLong(4),rs.getLong(5)));
        return ResponseEntity.ok().cacheControl(CacheControl.maxAge(Duration.ofSeconds(30))).body(totals);
    }
}

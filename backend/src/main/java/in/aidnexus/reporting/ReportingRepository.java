package in.aidnexus.reporting;

import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;

@Repository
public class ReportingRepository {
    private final Db db;

    public ReportingRepository(Db db) {
        this.db = db;
    }

    private long count(String sql) { return db.sql.queryForObject(sql,Long.class); }

    public Dashboard aggregate() {
        return new Dashboard(count("select count(*) from requests"),
                count("select count(*) from requests where status='CONFIRMED'"),
                count("select count(*) from requests where urgency='CRITICAL' and status in ('REQUESTED','VERIFIED')"),
                count("select count(*) from deliveries where status in ('ASSIGNED','DISPATCHED','IN_TRANSIT')"),
                count("select count(distinct volunteer_id) from deliveries where status in ('ASSIGNED','DISPATCHED','IN_TRANSIT')"));
    }

    public List<Map<String,Object>> shortages() {
        return db.list("""
            with demand as (
              select r.resource_id,sum(r.quantity-coalesce(used.qty,0)) as needed from requests r
              left join (select a.request_id,sum(case when d.status='CONFIRMED' then d.delivered_quantity
                when d.status='FAILED' then 0 else a.quantity end) qty from allocations a
                left join deliveries d on d.allocation_id=a.id where a.status<>'RELEASED' group by a.request_id) used
              on used.request_id=r.id where r.status='VERIFIED' group by r.resource_id
            ), supply as (select resource_id,sum(on_hand-reserved) available from stock group by resource_id)
            select d.resource_id,d.needed,coalesce(s.available,0) available,
            greatest(d.needed-coalesce(s.available,0),0) shortage
            from demand d left join supply s on s.resource_id=d.resource_id
            """);
    }
}

package in.aidnexus;

import in.aidnexus.common.Db;
import in.aidnexus.dispatch.DispatchRepository;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.SingleConnectionDataSource;
import org.springframework.web.server.ResponseStatusException;
import static org.junit.jupiter.api.Assertions.*;

class ReturnTest {
    @Test void partialReturnCreditsOnlyRemainingUnitsOnce() {
        try (var source = new SingleConnectionDataSource("jdbc:h2:mem:returns",true)) {
            var sql = new JdbcTemplate(source);
            sql.execute("create table deliveries(id uuid primary key,status varchar,delivered_quantity int,returned boolean,version int)");
            sql.execute("create table resources(id uuid,reusable boolean)");
            sql.execute("create table stock(warehouse_id uuid,resource_id uuid,on_hand int)");
            var id = UUID.randomUUID();
            var warehouse = UUID.randomUUID();
            var resource = UUID.randomUUID();
            var allocation = Map.<String,Object>of("quantity",23,"warehouse_id",warehouse,"resource_id",resource);
            var repo = new DispatchRepository(new Db(sql));
            sql.update("insert into deliveries values(?, 'PARTIAL',16,false,0)",id);
            sql.update("insert into stock values(?,?,2)",warehouse,resource);
            assertThrows(ResponseStatusException.class,()->repo.restore(id,allocation));
            sql.update("update deliveries set status='CONFIRMED'");
            repo.restore(id,allocation);
            assertThrows(ResponseStatusException.class,()->repo.restore(id,allocation));
            assertEquals(9,sql.queryForObject("select on_hand from stock",Integer.class));
        }
    }
}

package in.aidnexus.common;

import java.util.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;
import static org.springframework.http.HttpStatus.*;

@Component
public class Db {
    public final JdbcTemplate sql;

    public Db(JdbcTemplate sql) { this.sql = sql; }

    public List<Map<String,Object>> list(String query, Object... args) {
        return sql.queryForList(query, args);
    }

    public Map<String,Object> one(String query, Object... args) {
        return list(query, args).stream().findFirst()
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Record not found"));
    }

    public void change(String query, Object... args) {
        require(sql.update(query, args) == 1, "Update conflict");
    }

    public static void require(boolean condition, String message) {
        if (!condition) throw new ResponseStatusException(CONFLICT, message);
    }
}

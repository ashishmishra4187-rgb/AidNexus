package in.aidnexus.reporting;

import in.aidnexus.common.Db;
import java.time.*;
import java.util.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.dao.DataAccessException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import tools.jackson.databind.ObjectMapper;

@RestController
public class ForecastApi {
    public record Forecast(UUID resourceId,LocalDate day,String model,long quantity,int daysWithDemand) {}

    private final Db db;
    private final StringRedisTemplate cache;
    private final ObjectMapper mapper;
    private final boolean enabled;

    public ForecastApi(Db db,StringRedisTemplate cache,ObjectMapper mapper,@Value("${aid.redis}") boolean enabled) {
        this.db=db;
        this.cache=cache;
        this.mapper=mapper;
        this.enabled=enabled;
    }

    @GetMapping("/api/forecast/{resource}")
    @PreAuthorize("hasRole('ADMIN')")
    public Forecast forecast(@PathVariable UUID resource) {
        LocalDate today=LocalDate.now(ZoneOffset.UTC);
        String key="aid:forecast:"+resource+":"+today;
        if (enabled) {
            try {
                String hit=cache.opsForValue().get(key);
                if (hit!=null) return mapper.readValue(hit,Forecast.class);
            } catch (DataAccessException ignored) { /* Recompute from SQL when Redis is unavailable. */ }
        }
        db.one("select id from resources where id=?",resource);
        LocalDate start=today.minusDays(84);
        double[] days=new double[84];
        db.sql.query("""
            select created_at,quantity from requests where resource_id=?
              and status in ('VERIFIED','CONFIRMED') and created_at>=? and created_at<?
            """,rs -> {
                var date=rs.getTimestamp("created_at").toInstant().atZone(ZoneOffset.UTC).toLocalDate();
                days[(int)(date.toEpochDay()-start.toEpochDay())]+=rs.getInt("quantity");
            },resource,start.atStartOfDay().atOffset(ZoneOffset.UTC),today.atStartOfDay().atOffset(ZoneOffset.UTC));
        Forecast prediction=estimate(resource,today,days);
        if (enabled) {
            try { cache.opsForValue().set(key,mapper.writeValueAsString(prediction),Duration.ofMinutes(5)); }
            catch (DataAccessException ignored) { /* A cache miss does not affect the forecast. */ }
        }
        return prediction;
    }

    // Today's UTC total, predicted from complete days only. Never used for dispatch decisions.
    static Forecast estimate(UUID resource, LocalDate day, double[] days) {
        int active=(int)Arrays.stream(days).filter(n -> n>0).count();
        if (active<14) {
            long recent=Math.round(Arrays.stream(days,days.length-7,days.length).average().orElse(0));
            return new Forecast(resource,day,"SPARSE_7_DAY_MEAN",recent,active);
        }
        // Fit a linear autoregression y[t] = intercept + slope * y[t-7].
        int samples=days.length-7;
        double meanX=Arrays.stream(days,0,samples).average().orElseThrow();
        double meanY=Arrays.stream(days,7,days.length).average().orElseThrow();
        double covariance=0,variance=0;
        for (int i=0;i<samples;i++) {
            double x=days[i]-meanX;
            covariance+=x*(days[i+7]-meanY);
            variance+=x*x;
        }
        double slope=covariance/(variance+1);
        double estimate=meanY+slope*(days[samples]-meanX);
        return new Forecast(resource,day,"WEEKLY_RIDGE",Math.max(0,Math.round(estimate)),active);
    }
}

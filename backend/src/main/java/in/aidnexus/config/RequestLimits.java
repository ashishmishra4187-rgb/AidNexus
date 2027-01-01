package in.aidnexus.config;

import jakarta.servlet.*;
import jakarta.servlet.http.*;
import java.io.IOException;
import java.util.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.annotation.Order;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
@Order(-150)
public class RequestLimits extends OncePerRequestFilter {
    private final StringRedisTemplate redis;
    private final boolean shared;
    private final Map<String,Integer> counts = new HashMap<>();
    private long minute = -1;
    private static final DefaultRedisScript<Long> INCREMENT = new DefaultRedisScript<>(
            "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],120) end; return n",
            Long.class);

    public RequestLimits(StringRedisTemplate redis, @Value("${aid.redis}") boolean shared) {
        this.redis = redis;
        this.shared = shared;
    }

    private synchronized long local(String key,long window) {
        if (window > minute) { counts.clear(); minute = window; }
        if (counts.size() >= 50000 && !counts.containsKey(key)) return Long.MAX_VALUE;
        return counts.merge(key,1,Integer::sum);
    }

    private long count(String key, long window) {
        if (shared) {
            try { return redis.execute(INCREMENT,List.of("aid:limit:"+window+":"+key)); }
            catch (org.springframework.dao.DataAccessException unavailable) { /* Fall back per instance. */ }
        }
        return local(key,window);
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req,HttpServletResponse res,FilterChain chain)
            throws IOException,ServletException {
        String path = req.getServletPath();
        if (!"OPTIONS".equals(req.getMethod()) && (path.startsWith("/api/") || path.equals("/ws"))) {
            long now = System.currentTimeMillis()/1000;
            boolean recovery = path.endsWith("/forgot-password") || path.endsWith("/reset-password");
            boolean login = path.startsWith("/api/auth/");
            boolean credentials = path.equals("/api/auth/login") || path.equals("/api/auth/register");
            int limit = recovery ? 6 : credentials ? 12 : login ? 45 : 600;
            String key = req.getRemoteAddr()+":"+(login ? path : "api");
            if (count(key,now/60)>limit) {
                res.setStatus(429);
                res.setHeader("Retry-After",String.valueOf(60-now%60));
                return;
            }
        }
        chain.doFilter(req,res);
    }
}

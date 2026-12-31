package in.aidnexus.geography;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Repository;
import in.aidnexus.common.Db;
import org.springframework.core.env.Environment;
@Repository
public class GeographyRepository {
    private final Db db;
    private final Environment environment;

    public GeographyRepository(Db db, Environment environment) {
        this.db = db;
        this.environment = environment;
    }

    public void save(Shelter s) {
        db.change("insert into shelters(id,name,lat,lon,free_spaces) values(?,?,?,?,?)",
                s.id(),s.name(),s.location().latitude(),s.location().longitude(),s.freeSpaces());
    }

    public void capacity(UUID id, int free) {
        db.change("update shelters set free_spaces=? where id=?",free,id);
    }

    public List<Shelter> nearby(Coordinates at, double km) {
        String sql = "select id,name,lat,lon,free_spaces from shelters";
        boolean spatial = environment.matchesProfiles("prod");
        if (spatial) sql+=" where ST_DWithin(point_geog,ST_SetSRID(ST_MakePoint(?,?),4326)::geography,?)";
        return db.sql.query(sql,(rs,i)->new Shelter(rs.getObject("id",UUID.class),rs.getString("name"),
                new Coordinates(rs.getDouble("lat"),rs.getDouble("lon")),rs.getInt("free_spaces")),
                spatial?new Object[]{at.longitude(),at.latitude(),km*1000}:new Object[]{}).stream()
                .filter(s->spatial || at.distanceKm(s.location())<=km)
                .sorted(java.util.Comparator.comparingDouble(s->at.distanceKm(s.location()))).toList();
    }

    public UUID close(RoadClosure c) {
        db.change("insert into closures(id,road,lat,lon) values(?,?,?,?)",
                c.id(),c.road(),c.location().latitude(),c.location().longitude());
        return c.id();
    }

    public void block(UUID closure, UUID site, UUID request) {
        db.change("insert into blocked_routes values(?,?,?)",closure,site,request);
    }

    public void reopen(UUID id) { db.change("update closures set active=false where id=?",id); }

    public List<Map<String,Object>> closures() { return db.list("select * from closures where active"); }
}

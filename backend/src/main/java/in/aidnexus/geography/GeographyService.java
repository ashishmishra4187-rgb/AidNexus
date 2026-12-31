package in.aidnexus.geography;

import java.util.UUID;
import java.util.List;
import java.util.Map;
import java.time.Instant;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

@RestController
@RequestMapping("/api")
@Transactional
public class GeographyService {
    private final GeographyRepository geography;

    public GeographyService(GeographyRepository geography) {
        this.geography = geography;
    }

    public record Place(@NotBlank @Size(max=150) String name,@NotNull Coordinates location,
                        @PositiveOrZero int freeSpaces) {}

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/shelters")
    public Shelter add(@Valid @RequestBody Place p) {
        var s = new Shelter(UUID.randomUUID(),p.name(),p.location(),p.freeSpaces());
        geography.save(s);
        return s;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/shelters/{id}")
    public void capacity(@PathVariable UUID id,@RequestParam @PositiveOrZero int freeSpaces) {
        geography.capacity(id,freeSpaces);
    }

    @GetMapping("/shelters")
    public List<Shelter> nearby(@RequestParam double lat,@RequestParam double lon,
                                @RequestParam @Positive double km) {
        return geography.nearby(new Coordinates(lat,lon),km);
    }

    @GetMapping("/closures")
    public List<Map<String,Object>> closures() { return geography.closures(); }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/closures")
    public UUID close(@Valid @RequestBody Place p) {
        return geography.close(new RoadClosure(UUID.randomUUID(),p.name(),p.location(),Instant.now()));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/closures/{id}/block")
    public void block(@PathVariable UUID id,@RequestParam UUID warehouseId,@RequestParam UUID requestId) {
        geography.block(id,warehouseId,requestId);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @DeleteMapping("/closures/{id}")
    public void reopen(@PathVariable UUID id) { geography.reopen(id); }
}

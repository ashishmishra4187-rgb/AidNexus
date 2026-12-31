package in.aidnexus.organization;

import java.util.UUID;
import in.aidnexus.reporting.AuditLog;
import java.util.List;
import java.util.Map;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import in.aidnexus.identity.Actor;
import in.aidnexus.geography.Coordinates;

@RestController
@RequestMapping("/api")
@Transactional
public class OrganizationService {
    private final AuditLog audit;
    private final OrganizationRepository organizations;
    private final Actor actor;

    public OrganizationService(AuditLog audit, OrganizationRepository organizations, Actor actor) {
        this.audit = audit;
        this.organizations = organizations;
        this.actor = actor;
    }

    public record Site(@NotBlank @Size(max=150) String name, @NotNull Coordinates location) {}

    @PostMapping("/organizations")
    @PreAuthorize("hasRole('PROVIDER')")
    public UUID register(@RequestParam @NotBlank @Size(max=150) String name) {
        return organizations.register(name,actor.id());
    }

    @GetMapping("/organizations")
    public List<Map<String,Object>> list() { return organizations.list(actor); }

    @PostMapping("/organizations/{id}/verify")
    @PreAuthorize("hasRole('ADMIN')")
    public void verify(@PathVariable UUID id) {
        organizations.verify(id);
        audit.record(id,"ORGANIZATION_VERIFIED");
    }

    @PostMapping("/organizations/{id}/warehouses")
    public Warehouse add(@PathVariable UUID id, @RequestBody @Valid Site site) {
        actor.check(organizations.owner(id));
        return organizations.add(new Warehouse(UUID.randomUUID(),id,site.name(),site.location()));
    }

    @GetMapping("/warehouses")
    @PreAuthorize("hasAnyRole('ADMIN','PROVIDER')")
    public List<Map<String,Object>> sites() { return organizations.sites(); }
}



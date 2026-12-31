package in.aidnexus.inventory;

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

@RestController
@RequestMapping("/api")
@Transactional
public class InventoryService {
    private final AuditLog audit;
    private final InventoryRepository inventory;
    private final Actor actor;

    public InventoryService(AuditLog audit, InventoryRepository inventory, Actor actor) {
        this.audit = audit;
        this.inventory = inventory;
        this.actor = actor;
    }

    public record Item(@NotBlank @Size(max=100) String name, @NotBlank @Size(max=30) String unit,
                       boolean reusable, @Positive int grams) {}

    @PostMapping("/resources")
    @PreAuthorize("hasRole('ADMIN')")
    public UUID create(@RequestBody @Valid Item item) {
        return inventory.create(new Resource(UUID.randomUUID(),item.name(),item.unit(),item.reusable()),item.grams());
    }

    @GetMapping("/resources")
    public List<Map<String,Object>> catalog() { return inventory.catalog(); }

    @PostMapping("/stock")
    public void receive(@RequestParam UUID warehouseId, @RequestParam UUID resourceId,
                        @RequestParam @Positive int quantity) {
        inventory.receive(actor,warehouseId,resourceId,quantity);
        audit.record(warehouseId,"RECEIVED "+quantity+" "+resourceId);
    }

    @GetMapping("/stock")
    public List<Map<String,Object>> stock() { return inventory.stock(actor); }
}



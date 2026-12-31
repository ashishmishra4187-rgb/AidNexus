package in.aidnexus.matching;

import java.util.UUID;
import in.aidnexus.reporting.AuditLog;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.constraints.*;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;
import in.aidnexus.geography.Coordinates;
import in.aidnexus.notification.NotificationService;
import in.aidnexus.inventory.InventoryRepository;

@RestController
@RequestMapping("/api")
@Transactional
public class AllocationService {
    private final AuditLog audit;
    private final AllocationRepository allocations;
    private final InventoryRepository inventory;
    private final MatchingService matcher;
    private final Actor actor;
    private final NotificationService alerts;

    public AllocationService(AuditLog audit, AllocationRepository allocations, InventoryRepository inventory, MatchingService matcher, Actor actor, NotificationService alerts) {
        this.audit = audit;
        this.allocations = allocations;
        this.inventory = inventory;
        this.matcher = matcher;
        this.actor = actor;
        this.alerts = alerts;
    }

    @GetMapping("/allocations")
    public List<Map<String,Object>> list() { return allocations.list(actor); }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/requests/{id}/match")
    public MatchingService.Plan match(@PathVariable UUID id, @RequestParam(defaultValue="false") boolean reserve) {
        var request = allocations.lockRequest(id);
        UUID resource = (UUID)request.get("resource_id");
        int remaining = (int)request.get("quantity") - allocations.committed(id);
        Db.require(remaining>0,"Already covered");
        var destination = new Coordinates((double)request.get("lat"),(double)request.get("lon"));
        var plan = matcher.preview(resource,remaining,destination,allocations.candidates(id,resource));
        if (reserve) {
            audit.record(id,"MATCH_SINGLE");
            for (var option : plan.suggestions().stream().sorted(java.util.Comparator.comparing(
                    MatchingService.Suggestion::warehouseId)).toList()) {
                inventory.reserve(option.warehouseId(),resource,option.quantity());
                allocations.add(new Allocation(UUID.randomUUID(),id,option.warehouseId(),
                        option.quantity(),Allocation.Status.RESERVED));
            }
        }
        return plan;
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/matching/batch")
    public Map<UUID,MatchingService.Plan> batch(@RequestParam UUID resourceId,
            @RequestParam(defaultValue="false") boolean reserve) {
        var needs = new java.util.ArrayList<BatchPlanner.Need>();
        for (var row : allocations.queue(resourceId)) {
            UUID id = (UUID)row.get("id");
            int remaining = (int)row.get("quantity") - allocations.committed(id);
            if (remaining<=0) continue;
            var destination = new Coordinates((double)row.get("lat"),(double)row.get("lon"));
            needs.add(new BatchPlanner.Need(id,(String)row.get("urgency"),remaining,destination,
                    allocations.candidates(id,resourceId)));
        }
        var plans = new BatchPlanner().plan(needs);
        if (reserve) plans.forEach((request,plan) -> {
            audit.record(request,"MATCH_BATCH");
            for (var option : plan.suggestions()) {
                inventory.reserve(option.warehouseId(),resourceId,option.quantity());
                allocations.add(new Allocation(UUID.randomUUID(),request,option.warehouseId(),
                        option.quantity(),Allocation.Status.RESERVED));
            }
        });
        return plans;
    }

    @PostMapping("/allocations/{id}/split")
    @PreAuthorize("hasRole('ADMIN')")
    public UUID split(@PathVariable UUID id, @RequestParam @Positive int quantity) {
        UUID part = allocations.split(id,quantity);
        audit.record(id,"SPLIT "+quantity+" "+part);
        return part;
    }

    public enum Decision { APPROVE, ACCEPT, RELEASE }

    @PostMapping("/allocations/{id}")
    public void decide(@PathVariable UUID id, @RequestParam Decision decision) {
        var row = allocations.lock(id);
        UUID provider = (UUID)row.get("owner_id");
        actor.check(provider);
        String state = (String)row.get("status");
        Db.require(decision==Decision.RELEASE || !allocations.expired(row),"Reservation expired");
        switch (decision) {
            case APPROVE -> {
                Db.require(actor.admin() && state.equals("RESERVED"),"Requires coordinator and reservation");
                allocations.ensureOpen(id);
                allocations.transition(id,"APPROVED");
                alerts.send(provider,"Allocation approved "+id);
            }
            case ACCEPT -> {
                Db.require(actor.id().equals(provider) && state.equals("APPROVED"),"Requires provider approval");
                allocations.transition(id,"ACCEPTED");
                alerts.admins("Allocation accepted "+id);
            }
            case RELEASE -> {
                Db.require(Set.of("RESERVED","APPROVED","ACCEPTED").contains(state),"Cannot release");
                inventory.settle((UUID)row.get("warehouse_id"),(UUID)row.get("resource_id"),(int)row.get("quantity"),false);
                allocations.release(id);
                alerts.admins("Allocation released "+id);
            }
        }
        audit.record(id,"ALLOCATION_"+decision);
        alerts.send((UUID)row.get("citizen_id"),"Request "+row.get("request_id")+" allocation decision "+decision);
    }
}



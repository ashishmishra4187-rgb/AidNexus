package in.aidnexus.dispatch;

import java.util.UUID;
import in.aidnexus.reporting.AuditLog;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;
import in.aidnexus.notification.NotificationService;
import in.aidnexus.inventory.InventoryRepository;
import in.aidnexus.sync.SyncCommand;
import in.aidnexus.matching.AllocationRepository;

@RestController
@RequestMapping("/api")
@Transactional
public class DispatchService {
    private final AuditLog audit;
    private final DispatchRepository dispatch;
    private final AllocationRepository allocations;
    private final InventoryRepository inventory;
    private final Actor actor;
    private final NotificationService alerts;

    public DispatchService(AuditLog audit, DispatchRepository dispatch, AllocationRepository allocations, InventoryRepository inventory, Actor actor, NotificationService alerts) {
        this.audit = audit;
        this.dispatch = dispatch;
        this.allocations = allocations;
        this.inventory = inventory;
        this.actor = actor;
        this.alerts = alerts;
    }

    public record Truck(@NotNull UUID organizationId, @NotBlank @Size(max=40) String registration,
                        @Positive int capacityKg) {}

    @PostMapping("/vehicles")
    public Vehicle vehicle(@RequestBody @Valid Truck truck) {
        var v = new Vehicle(UUID.randomUUID(),truck.organizationId(),truck.registration(),truck.capacityKg());
        dispatch.vehicle(v,actor);
        return v;
    }

    @GetMapping("/vehicles")
    public List<Map<String,Object>> vehicles() { return dispatch.vehicles(actor); }

    @PostMapping("/deliveries")
    @PreAuthorize("hasRole('ADMIN')")
    public UUID assign(@RequestParam UUID allocationId, @RequestParam UUID volunteerId, @RequestParam UUID vehicleId) {
        var a = allocations.lock(allocationId);
        Db.require("ACCEPTED".equals(a.get("status")),"Provider must accept");
        allocations.ensureOpen(allocationId);
        dispatch.ensureUnassigned(allocationId);
        UUID id = dispatch.assign(a,volunteerId,vehicleId);
        alerts.send(volunteerId,"New delivery "+id);
        audit.record(id,"ASSIGNED "+volunteerId);
        return id;
    }

    @GetMapping("/deliveries")
    public List<Map<String,Object>> tasks() { return dispatch.tasks(actor); }

    @PostMapping("/deliveries/{id}/return")
    @PreAuthorize("hasRole('ADMIN')")
    public void returned(@PathVariable UUID id) {
        dispatch.restore(id,allocations.lock(dispatch.allocation(id)));
        audit.record(id,"RETURNED");
    }

    public record Receipt(UUID id, Delivery.Status status, int deliveredQuantity, long version) {}

    public Receipt advance(SyncCommand cmd) {
        UUID id = cmd.deliveryId();
        UUID allocation = dispatch.allocation(id);
        var a = allocations.lock(allocation);
        var d = dispatch.lock(id);
        var next = cmd.status();
        String current = (String)d.get("status");
        if (next==Delivery.Status.CONFIRMED) actor.check(a.get("citizen_id"));
        else actor.check(d.get("volunteer_id"));
        int total = (int)a.get("quantity");
        int amount = cmd.deliveredQuantity();
        boolean valid = switch(next) {
            case DISPATCHED -> current.equals("ASSIGNED") && amount==0;
            case IN_TRANSIT -> current.equals("DISPATCHED") && amount==0;
            case FAILED -> Set.of("DISPATCHED","IN_TRANSIT").contains(current) && amount==0;
            case DELIVERED -> current.equals("IN_TRANSIT") && amount==total;
            case PARTIAL -> current.equals("IN_TRANSIT") && amount>0 && amount<total;
            case CONFIRMED -> Set.of("DELIVERED","PARTIAL").contains(current)
                    && amount==(int)d.get("delivered_quantity");
            default -> false;
        };
        Db.require(valid,"Invalid delivery transition or quantity");
        if (next==Delivery.Status.DISPATCHED) {
            allocations.ensureOpen(allocation);
            inventory.settle((UUID)a.get("warehouse_id"),(UUID)a.get("resource_id"),total,true);
            allocations.transition(allocation,"ISSUED");
        }
        dispatch.update(id,cmd.expectedVersion(),next,amount);
        audit.record(id,"DELIVERY_"+next+" "+amount);
        if (next==Delivery.Status.CONFIRMED) dispatch.complete((UUID)a.get("request_id"));
        String message = "Delivery "+id+" "+next;
        alerts.send((UUID)a.get("citizen_id"),message);
        alerts.send((UUID)a.get("owner_id"),message);
        alerts.admins(message);
        return new Receipt(id,next,amount,cmd.expectedVersion()+1);
    }
}


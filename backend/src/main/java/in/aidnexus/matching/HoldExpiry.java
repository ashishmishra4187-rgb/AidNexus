package in.aidnexus.matching;

import in.aidnexus.inventory.InventoryRepository;
import in.aidnexus.notification.NotificationService;
import java.util.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;

@Component
public class HoldExpiry {
    private final AllocationRepository allocations;
    private final InventoryRepository inventory;
    private final NotificationService alerts;
    private final TransactionTemplate tx;

    public HoldExpiry(AllocationRepository allocations, InventoryRepository inventory,
                      NotificationService alerts, TransactionTemplate tx) {
        this.allocations = allocations;
        this.inventory = inventory;
        this.alerts = alerts;
        this.tx = tx;
    }

    @Scheduled(fixedDelay=30000)
    public void sweep() {
        for (UUID id : allocations.due()) {
            tx.executeWithoutResult(transaction -> {
                var row = allocations.lock(id);
                if (!Set.of("RESERVED","APPROVED").contains(row.get("status")) || !allocations.expired(row)) return;
                inventory.settle((UUID)row.get("warehouse_id"), (UUID)row.get("resource_id"),
                        (int)row.get("quantity"),false);
                allocations.release(id);
                alerts.admins("Reservation expired "+id);
                alerts.send((UUID)row.get("owner_id"),"Reservation expired "+id);
                alerts.send((UUID)row.get("citizen_id"),"Request "+row.get("request_id")+" needs reassignment");
            });
        }
    }
}

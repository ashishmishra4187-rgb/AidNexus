package in.aidnexus.demand;

import java.util.UUID;
import in.aidnexus.reporting.AuditLog;
import java.util.List;
import java.util.Map;
import java.time.Instant;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import in.aidnexus.identity.Actor;
import in.aidnexus.geography.Coordinates;
import in.aidnexus.notification.NotificationService;

@RestController
@RequestMapping("/api")
@Transactional
public class RequestService {
    private final AuditLog audit;
    private final RequestRepository requests;
    private final Actor actor;
    private final NotificationService alerts;

    public RequestService(AuditLog audit, RequestRepository requests, Actor actor, NotificationService alerts) {
        this.audit = audit;
        this.requests = requests;
        this.actor = actor;
        this.alerts = alerts;
    }

    public record Need(@NotNull UUID resourceId, @Positive int quantity, @Positive int peopleAffected,
                       @NotNull Coordinates location, @NotNull Urgency urgency, @Size(max=2000) String description) {}

    @PostMapping("/requests")
    public UUID submit(@RequestBody @Valid Need n) {
        UUID id = requests.save(new ReliefRequest(UUID.randomUUID(),actor.id(),n.resourceId(),n.quantity(),
                n.peopleAffected(),n.location(),n.urgency(),RequestStatus.REQUESTED,Instant.now(),n.description()));
        alerts.admins("New "+n.urgency()+" request "+id);
        return id;
    }

    @GetMapping("/requests")
    public List<Map<String,Object>> queue() { return requests.queue(actor); }

    @PostMapping("/requests/{id}/review")
    @PreAuthorize("hasRole('ADMIN')")
    public void review(@PathVariable UUID id, @RequestParam boolean approve) {
        update(id,approve?RequestStatus.VERIFIED:RequestStatus.REJECTED);
    }

    @PostMapping("/requests/{id}/cancel")
    public void cancel(@PathVariable UUID id) { update(id,RequestStatus.CANCELLED); }

    private void update(UUID id, RequestStatus status) {
        alerts.send(requests.review(id,status,actor),"Request "+id+" "+status);
        audit.record(id,"REQUEST_"+status);
    }
}



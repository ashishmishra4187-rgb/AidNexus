package in.aidnexus.sync;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import in.aidnexus.common.Db;
import in.aidnexus.identity.Actor;
import in.aidnexus.dispatch.DispatchService;
import tools.jackson.databind.ObjectMapper;
import in.aidnexus.demand.RequestService;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@Transactional
public class SyncService {
    private final Actor actor;
    private final SyncRepository operations;
    private final DispatchService dispatch;
    private final ObjectMapper mapper;
    private final RequestService requests;

    public SyncService(Actor actor, SyncRepository operations, DispatchService dispatch, ObjectMapper mapper,
                       RequestService requests) {
        this.requests = requests;
        this.actor = actor;
        this.operations = operations;
        this.dispatch = dispatch;
        this.mapper = mapper;
    }

    @PostMapping("/sync/requests/{operationId}")
    public UUID submit(@PathVariable UUID operationId,@RequestBody @Valid RequestService.Need need) {
        var previous = operations.previous(actor.id(),operationId);
        String payload = mapper.writeValueAsString(need);
        if (!previous.isEmpty()) {
            var row = previous.getFirst();
            Db.require(payload.equals(row.get("payload")),"Operation ID reused");
            return UUID.fromString((String)row.get("result"));
        }
        UUID id = requests.submit(need);
        operations.record(actor.id(),operationId,payload,id.toString());
        return id;
    }

    @PostMapping({"/sync","/deliveries/update"})
    public DispatchService.Receipt apply(@RequestBody @Valid SyncCommand command) {
        var previous = operations.previous(actor.id(),command.operationId());
        if (!previous.isEmpty()) {
            var saved = previous.getFirst();
            Db.require(command.toString().equals(saved.get("payload")),"Operation ID reused");
            return mapper.readValue((String)saved.get("result"),DispatchService.Receipt.class);
        }
        var receipt = dispatch.advance(command);
        operations.record(actor.id(),command.operationId(),command.toString(),mapper.writeValueAsString(receipt));
        return receipt;
    }
}

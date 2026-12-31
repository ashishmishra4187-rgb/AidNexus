# AidNexus architecture | GGSIPU2633

Web and mobile clients use the same Spring Boot API. Ten feature packages share one database and transaction manager.
The service classes expose HTTP operations and coordinate transactions. Repository classes wrap parameterized JDBC queries.
Flyway creates relational constraints. The dev and test profiles use H2 by default. Production adds the PostGIS shelter index.

## Boundaries

| Package | Responsibilities |
| --- | --- |
| identity | BCrypt credentials, citizen registration, role promotion and 30-minute signed JWTs |
| organization | Provider ownership, administrator verification, warehouses |
| demand | Request creation, ordered queue, coordinator review, cancellation |
| inventory | Resource units and weight, receipts, reservation and issue balances |
| matching | Nearest preview, priority flow plans, reservation, approval, release and split |
| dispatch | Vehicle availability and capacity, volunteer assignments, versioned delivery transitions |
| geography | Shelter searches, road closures, directed shortest-time routes |
| sync | Actor-scoped operation replay for field requests and shipment updates |
| notification | Durable SQL inbox, after-commit WebSocket hints, optional Redis pub/sub |
| reporting | Coordinator metrics, global resource gaps and audit history |

## Correctness rules

- Public registration always creates a citizen. A coordinator grants a field role. The server derives actor identity from the token.
- Provider ownership is checked before warehouse, vehicle and stock writes. Citizens see their own requests and shipment summaries.
- Request status, allocation status and delivery status are separate. A request can have many allocations and each allocation has at most one shipment.
- Matching locks verified requests. It subtracts commitments and confirmed quantities before making plans. Stock updates check availability in SQL, so simultaneous reservations cannot make the balance negative. Any failed reservation rolls back the plan.
- One-request matching uses straight-line distance. Batch planning uses OR-Tools maximum flow with minimum cost, one resource and urgency level at a time. Earlier queued requests get a small cost advantage within a tier. The objective measures unit-distance, not total vehicle travel. Review before dispatch.
- Blocked warehouse-request pairs are excluded from new plans and checked again at approval, assignment and issue. The routing endpoint uses Dijkstra on client-provided directed segments and active closure IDs. It does not infer closures from coordinates.
- Split an oversized reservation into smaller shipments before approval. Assignment locks the volunteer and vehicle and checks resource weight. A vehicle can perform one active shipment at a time.
- Issue decrements reserved and on-hand quantities together. Failed shipments reopen demand without automatically returning goods. When 300 of 500 units are confirmed and the remaining 200 fail, another plan can cover the outstanding 200.
- A confirmed partial shipment counts only its delivered quantity. A full physical return of failed stock or confirmed reusable equipment requires an explicit coordinator action.
- Each offline operation stores the actor, client key, payload and result in the transaction that applies the change. Identical retries replay the result. Changed payloads and stale versions conflict.
- Notifications persist before publication. Redis distributes inbox refresh hints between nodes. Clients should refetch after reconnect. Dashboard fulfilment divides confirmed requests by all submissions, including cancellations. Shortages compare global uncommitted demand against available supply, ignoring reachability.

## Operational limits

Use synthetic data until an operator has reviewed access policies, privacy, backups, request abuse protection, credentials, load and failure recovery.
Browser and mobile clients must implement local queues, GPS capture and maps. OSRM imports a local
road extract. GPS updates, hold expiry, forecasting and optional Kafka delivery are implemented.
Fleet-wide vehicle routing and partial stock-return reconciliation remain outside this build.
Prometheus and Grafana are available through the extended Compose stack.
Access tokens reference revocable SQL sessions. The staging workflow requires an operator-provided host.
The isolated Compose integration test runs two production-profile API nodes with PostGIS
and Redis. The default Maven suite runs independently of Docker.

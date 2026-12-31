# AidNexus backend

**Start here for the expanded local stack**. [Operations and API guide](OPERATIONS.md)
includes credentials, account recovery, GPS, routing, monitoring, load tests and deployment.
The base Compose commands below run only the API, PostgreSQL and Redis. Use the same
Compose file combination consistently so the extra integrations stay enabled.

Spring Boot 4.2.1, Java 21, Maven, JDBC, Flyway and OR-Tools. Start in this directory.
Use synthetic data for development. This is a coordination prototype and has not been validated for emergency operations.

## Local development on Windows

Use a JDK 21 or newer. If Maven finds Java 17, select a newer JDK first. This machine has JDK 24.

```powershell
$env:JAVA_HOME = 'C:\Program Files\Java\jdk-24'
$env:ADMIN_EMAIL = 'coordinator@example.org'
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('',(Read-Host 'New admin password' -AsSecureString)).Password
.\mvnw.cmd spring-boot:run
```

Use your own email and a password with at least 12 characters and at most 72 UTF-8 bytes.
The admin is created once. Changing environment variables does not change an existing password.
Omit both variables after provisioning. With no admin configured on first start you can register citizens but cannot grant roles.
In IntelliJ set the same environment variables in the AidNexus run configuration.
The default dev profile listens on 127.0.0.1:8080 and stores H2 data in ./data.
Stop the server before starting a second instance. Without JWT_SECRET a new local key is generated on every restart.

- [Swagger UI](http://localhost:8080/swagger-ui/index.html)
- [OpenAPI JSON](http://localhost:8080/v3/api-docs)
- [Health](http://localhost:8080/actuator/health)

Run `mvn clean verify` or `.\mvnw.cmd clean verify` for the automated tests and runnable JAR.
The test profile uses in-memory H2. TEST_DB_URL, SPRING_DATASOURCE_USERNAME and SPRING_DATASOURCE_PASSWORD can target a disposable empty PostgreSQL database.
Tests create accounts and relief records. Never point them at a populated database.

## Trying the API

All paths here start with /api. Send JSON bodies using Content-Type application/json.
Call POST /auth/login with the configured admin email and password. Copy the token into Swagger's Authorize dialog.
Other clients send Authorization: Bearer followed by a space and the token. Tokens expire after 30 minutes.

1. POST /auth/register with {"email":"citizen@example.org","password":"your-long-password"}.
   Repeat with separate provider and volunteer accounts. Each account starts as CITIZEN.
2. As admin GET /users, then POST /users/{id}/role?role=PROVIDER or VOLUNTEER.
   Users log in again for new claims. GET /me returns the authenticated profile.
3. As provider POST /organizations?name=FoodBank. Admin calls POST /organizations/{id}/verify.
   Provider calls POST /organizations/{id}/warehouses with {"name":"Depot","location":{"latitude":28.6,"longitude":77.2}}.
4. Admin POST /resources with {"name":"Water","unit":"litre","grams":1000,"reusable":false}.
   Provider POST /stock?warehouseId={id}&resourceId={id}&quantity=100. This adds stock, so avoid blind retries.
   POST /vehicles with {"organizationId":"replace-with-uuid","registration":"DL01","capacityKg":200}.
5. Citizen POST /requests with the body below. For offline replay POST /sync/requests/{operationId} with the same body and a stable client UUID.

```json
{
  "resourceId": "replace-with-uuid",
  "quantity": 100,
  "peopleAffected": 50,
  "location": {"latitude": 28.61, "longitude": 77.21},
  "urgency": "CRITICAL",
  "description": "Drinking water needed"
}
```

6. Admin GET /requests then POST /requests/{id}/review?approve=true.
   POST /requests/{id}/match previews nearest supply. POST /matching/batch?resourceId={id} previews the priority plan.
   Add reserve=true as a query parameter to commit either plan. A reservation is a hold, not a dispatch.
7. GET /allocations. If needed POST /allocations/{id}/split?quantity=30 before approval.
   Admin POST /allocations/{id}?decision=APPROVE. Provider repeats with ACCEPT.
   RELEASE frees an unissued hold. New reserved and approved holds expire after 30 minutes by default.
   Provider acceptance stops the timer. Previously created holds without deadlines need manual review.
8. Admin POST /deliveries?allocationId={id}&volunteerId={id}&vehicleId={id}. Each assignment must fit a vehicle from that provider.
   GET /deliveries returns task IDs and versions. GET /allocations gives citizens their delivery progress.
9. Volunteer POST /sync or /deliveries/update. Use a new operationId for each change, retain the exact payload on retries,
   and use the last returned version for the next operation. Refresh on HTTP 409. Do not automatically overwrite conflicts.

```json
{
  "operationId": "replace-with-client-uuid",
  "deliveryId": "replace-with-delivery-uuid",
  "expectedVersion": 0,
  "status": "DISPATCHED",
  "deliveredQuantity": 0,
  "recordedAt": "2026-12-01T12:00:00Z"
}
```

10. Send IN_TRANSIT with zero, then DELIVERED with full quantity or PARTIAL with the actual quantity.
    Citizen or administrator sends CONFIRMED with that same quantity. A FAILED shipment reopens demand.
    POST /deliveries/{id}/return only when all failed goods or all confirmed reusable items have physically returned.
    After recipient confirmation, admins can confirm warehouse receipt of the undelivered balance once under Deliveries. GET /dashboard, /shortages and /audit/{subject} require admin access.

## Maps and events

- GET /shelters?lat=28.6&lon=77.2&km=10. Admin POST /shelters takes a depot-style body plus freeSpaces.
- Admin POST /closures takes name and location. POST /closures/{id}/block?warehouseId={id}&requestId={id} excludes a specific pair.
  DELETE /closures/{id} reopens it. Recheck active deliveries and release affected pre-dispatch allocations before rematching.
- POST /routes takes start, end and roads. Each road contains from, to, seconds and optional closureId.
  All points use latitude and longitude. Provide directed segments with matching junctions.
  The server calculates the fastest open path over the submitted graph. It does not fetch map data.
- POST /notifications/ticket then open ws://localhost:8080/ws?ticket={ticket} within 30 seconds.
  Each ticket works once. On an inbox message refresh GET /notifications. Refresh on reconnect too.
  FRONTEND_ORIGIN defaults to http://localhost:5173. Use HTTPS and WSS behind a TLS proxy for deployment.

## PostgreSQL, PostGIS and Redis

Set DB_PASSWORD, ADMIN_EMAIL, ADMIN_PASSWORD and a random JWT_SECRET of at least 32 bytes before running
`docker compose up --build`. Keep secrets outside source control. The compose file binds only the API on localhost.
For a separate installation use SPRING_PROFILES_ACTIVE=prod, DB_URL (JDBC), DB_USER, DB_PASSWORD and JWT_SECRET.
Provision PostGIS or allow its creation by the Flyway user. The prod profile disables Swagger and uses spatial queries.
Redis fan-out is optional. Set ENABLE_REDIS=true and SPRING_DATA_REDIS_HOST to enable it.
WebSocket tickets live on the issuing node. Use sticky routing for multiple instances.

See [architecture](ARCHITECTURE.md) and [the HTTP workflow test](src/test/java/in/aidnexus/WorkflowTest.java).

## Local Compose verification

From this backend folder, keep the credentials in the ignored .env file private.
Use `docker compose ps` and `docker compose logs --tail 40 api` to inspect services.
The API uses the production profile at http://127.0.0.1:8080. Swagger is disabled.
Stop Compose before starting IntelliJ on that port. Use `docker compose stop` to stop
and `docker compose up -d` to resume. Removing the database volume destroys local records.

To rerun the disposable verification with Docker Desktop, Java 21+, Maven and Python 3:

```powershell
docker compose -p backend build api
python validate_compose.py
mvn -B test
```

The Python runner expects the locally built backend-api:latest image and dependency
images listed in [the workflow](.github/workflows/backend.yml). Start the expanded
stack first to cache the images, including OSRM.
It creates a random Compose project, ephemeral database, temporary secrets and two
loopback-only API ports. The fixed test login belongs only to this disposable stack.
Never merge compose.validation.yaml into the persistent project. The runner cleans
up its own project in a finally block. Build again after application changes.

The workflow checks spatial filtering, cross-node notification delivery, authorization,
matching, contention, delivery and replay. The runner restores a temporary database
dump, compares selected aggregates, stops test Redis and checks subscriber recovery.
It also measures 100 authenticated dashboard reads at 10 workers. Results depend on
the local machine and dataset. See [validation notes](VALIDATION.md).

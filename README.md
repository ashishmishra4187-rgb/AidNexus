# AidNexus

AidNexus is a disaster relief coordination prototype. It connects people requesting supplies with organizations that hold stock and volunteers who deliver it. Coordinators can follow each request from review through recipient confirmation.

[Backend checks](https://github.com/ashishmishra4187-rgb/AidNexus/actions/workflows/backend.yml) · [Web and mobile checks](https://github.com/ashishmishra4187-rgb/AidNexus/actions/workflows/frontend.yml) · [Local setup](#run-locally) · [Documentation](#documentation)

## How a delivery works

| Step | Role | Action |
| --- | --- | --- |
| 1. Request | Citizen | Choose supplies, quantity, urgency and a drop-off point. |
| 2. Review | Admin | Verify the request, match it with warehouse stock and approve the reservation. |
| 3. Accept | Provider | Confirm that the organization can supply the reserved items. |
| 4. Assign | Admin | Choose a volunteer and vehicle for the accepted allocation. |
| 5. Deliver | Volunteer | Check the pickup, dispatch the stock, follow the route and record the quantity delivered. |
| 6. Confirm | Citizen | Confirm the quantity received. A partial delivery leaves the outstanding demand visible. |

**Inventory example.** If a warehouse holds 25 blankets and reserves 16, it has 9 available and 25 on hand. Dispatch reduces the on-hand count to 9. Cancelling the reservation before dispatch makes all 25 available again.

## Features and limits

- **Coordination.** Providers manage organizations, warehouses and vehicles. Admins monitor shortages, forecast demand and export request reports to PDF or Excel.
- **Reporting.** The public chart groups requests by status. The people count sums group sizes across confirmed requests, so repeat recipients may be counted more than once.
- **Poor connectivity.** The web app queues supported updates for synchronization after reconnection. After an initial online visit, the production build can display a Delhi overview map offline.
- **Navigation.** With a routing server configured, volunteers can use GPS guidance and spoken directions. During an active trip, guidance can switch to a previously downloaded alternative. New routes and current closure checks require connectivity.
- **Access.** The web interface supports English and Hindi. A separate mobile client serves volunteers.

AidNexus has not been validated for emergency operations. Use synthetic records for development and demonstrations.

## Run locally

Install **JDK 21**, **Node.js 24** and **npm**. The repository includes the Maven wrapper. The default development profile uses a local H2 database, so you can try the core workflow without Docker.

```sh
git clone https://github.com/ashishmishra4187-rgb/AidNexus.git
cd AidNexus
```

### 1. Start the API

From the repository root in PowerShell, set the initial admin credentials and start Spring Boot.

```powershell
cd backend
$env:ADMIN_EMAIL = 'coordinator@example.org'
$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', (Read-Host 'New admin password' -AsSecureString)).Password
.\mvnw.cmd spring-boot:run
```

On macOS or Linux, set the same environment variables in your shell and run `sh mvnw spring-boot:run` from `backend`.

Choose a password of at least 12 characters and at most 72 UTF-8 bytes. The admin account is created once. You can omit both variables on later starts. Check [API health](http://127.0.0.1:8080/actuator/health) before starting the web client.

### 2. Start the web client

In a second terminal, start from the repository root.

```sh
cd frontend
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). To try the full workflow, create separate citizen, provider and volunteer accounts. Sign in as the admin to approve role applications and verify the provider organization. Add stock and a vehicle as the provider before matching a request.

## Architecture

| Component | Technology | Responsibility |
| --- | --- | --- |
| [Web client](frontend/) | React, TypeScript, Vite, TanStack Query, Leaflet | Role-specific workspaces, maps and offline updates |
| [API](backend/) | Java 21, Spring Boot, Spring Security, JDBC, OR-Tools | Access control, inventory, matching and delivery transitions |
| Data | H2 for development, PostgreSQL with PostGIS for deployment, Flyway | Persistent records, spatial queries and schema migrations |
| [Volunteer app](frontend/mobile/) | Expo, React Native, SQLite, SecureStore | Field assignments, queued updates and session storage |

The [operations guide](backend/OPERATIONS.md) covers Docker Compose, Redis, OSRM road routing, messaging and monitoring.

## Run the checks

Run these commands from the repository root in PowerShell. The browser suites require Google Chrome. The integration suite starts its own test API using the JAR produced by Maven.

```powershell
cd backend
.\mvnw.cmd verify
cd ../frontend
npm ci
npm run lint
npm run test:field
npm run test:integration
```

On macOS or Linux, replace `.\mvnw.cmd verify` with `sh mvnw verify`. GitHub Actions also checks the Docker image, database restore, concurrent requests and Android and iOS bundle exports.

## Documentation

- [Backend setup and API workflow](backend/README.md)
- [Web client and role-specific pages](frontend/README.md)
- [Volunteer mobile app](frontend/mobile/README.md)
- [Offline, GPS and messaging checks](frontend/FIELD-CHECKS.md)
- [Deployment configuration](frontend/DEPLOYMENT.md)

## Production hosting

See the [HTTPS deployment and recovery runbook](ops/README.md) for the single-server release workflow, gateway configuration and backup schedule.

# AidNexus

AidNexus coordinates disaster relief requests, inventory, volunteers and deliveries.

- [Spring Boot backend](backend/README.md) and [operations guide](backend/OPERATIONS.md)
- [React frontend](frontend/README.md) and [deployment guide](frontend/DEPLOYMENT.md)
- [Mobile project](frontend/mobile/README.md)
- [Offline, messaging and field checks](frontend/FIELD-CHECKS.md)

## Local checks

Use JDK 21 and Maven in the backend directory to run `mvn package`. In frontend, use Node 26 and run `npm ci`, `npm run lint`, `npm run test:field` and `npm run test:integration`. The browser tests require Chrome. Start the frontend with `npm run dev` and the API on port 8080.

Supply local secrets separately. The public chart groups requests by status. People are summed per confirmed request and may include repeat recipients. The admin dashboard reads operational totals from the API.

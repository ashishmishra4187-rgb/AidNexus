# Free demo hosting

Use a Render Free web service and a separate Neon Free PostgreSQL database per repository. Confirm free plans and no billable overages before publishing. Never use real emergency or customer records. Render terminates TLS. Caddy serves the SPA, API and WebSocket on one origin. No persistent files are stored in the container.

Create a Blueprint using the root render.yaml. Supply the direct Neon JDBC URL (jdbc:postgresql://HOST/DB?sslmode=require), username and password separately in the Render dashboard. Never paste credentials into GitHub. Check /ready and the sign-in page after startup. The service sleeps when idle. The two apps share a workspace quota. Deploy updates manually after CI passes.

Use an empty database with PostGIS support. Set the initial admin email and a random password of at least 12 characters. Remove these two settings after first use, retaining JWT_SECRET. Routing and recovery require separately provisioned OSRM and mail. Do not enable paid integrations.

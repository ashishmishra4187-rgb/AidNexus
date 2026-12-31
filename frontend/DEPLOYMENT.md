# Deploy the AidNexus website

Use separate deployments for the static site and Spring Boot. The mobile client is outside this release. No hosting account or domain is provisioned by the repository.

## Backend first

1. Provision PostgreSQL with PostGIS, enable encrypted connections, and configure scheduled backups. Test a restore into a separate database. Give Flyway permission to run the migrations or provision extensions beforehand.
2. Deploy the backend directory using its Dockerfile. Expose HTTPS and forward WebSocket upgrades on /ws. The container listens on 8080 unless SERVER_PORT is set. Use /actuator/health for health checks.
3. Set SPRING_PROFILES_ACTIVE=prod, DB_URL (JDBC), DB_USER, DB_PASSWORD, and JWT_SECRET (fresh random value of at least 32 bytes) on the backend host. Set FRONTEND_ORIGIN to the exact HTTPS site origin without a trailing slash. Use a separate deployment for staging.
4. For a fresh database set ADMIN_EMAIL to a mailbox you control and ADMIN_PASSWORD to a new unique secret of 12 to 72 bytes. Never reuse the local password. After verifying access remove both bootstrap variables. Changing them does not reset an existing account. For an existing account use password recovery with working email delivery before going public.
5. Configure SPRING_MAIL_HOST, SPRING_MAIL_PORT, SPRING_MAIL_USERNAME, SPRING_MAIL_PASSWORD, the provider's SMTP authentication and TLS settings, and MAIL_FROM. Verify reset codes using a controlled inbox. Configure OSRM_URL if driving routes are required. Verify real SMS only if enabled.
6. Keep credentials out of source control and browser variables. Redact tokens, WebSocket tickets, coordinates and contact details in logs. Configure alerts for errors, downtime and backup failures.

## Frontend on Vercel or Netlify

Select the frontend directory as project root, Node 24, npm ci, npm run build:deploy and dist as the only publish directory. Both hosting configurations include SPA rewrites and response headers. Use the same command for manual release builds. The ordinary npm run build is for local preview and integration tests.

Set VITE_API_BASE_URL to the real HTTPS API address ending in /api without a trailing slash. The hosted mode reads hosting variables or a local .env.hosted.local file. The development proxy is unavailable on static hosting. VITE_TILE_URL optionally supplies an HTTPS Leaflet tile template. Choose a tile provider appropriate for traffic and privacy. All VITE_ values are public. Rebuild after changing them.

## Release checks

- Run npm run lint and npm run test:integration locally with the default relative API path. See INTEGRATION.md. The test builds a local preview, so run build:deploy again before publishing.
- On staging, reload a nested route and check sign-in, registration, password reset, token refresh, sign-out, and role permissions. Check that a reload restores the account while the tab access token is valid, and that logout removes it. Only the access token is stored in sessionStorage. A reload drops the in-memory refresh token.
- Exercise request creation and cancellation, review, allocation, volunteer assignment and delivery confirmation. Verify live updates between two browsers, permission denial for GPS, map tiles, offline retry, and small-screen layouts.
- Confirm /demo/screens and /screens redirect away from the gallery. Review data retention before collecting personal information. Unsent updates can include coordinates and notes and remain in IndexedDB after sign-out. Use trusted devices.
- Verify HTTPS, browser security headers, API origin restrictions, rate limits and monitoring. Keep the previous release available for rollback.

## Area search

Set VITE_PHOTON_URL to an HTTPS Photon-compatible /api/ endpoint with browser access from your site. The default public Photon demo is for occasional testing only. Use your own instance for normal traffic. Suggestions send the typed text after three characters and a 450 ms pause. Find also sends an explicit search. Map selection and manual coordinates remain available without search.

## Website release checks

- Review /privacy and /terms with the operator. Add the actual support contact, data retention periods, processors and jurisdiction-specific notices before launch. Unsent location data persists in IndexedDB until synced or explicitly discarded. Review the offline queue on shared devices.
- For SMS, configure SMS_URL and SMS_TOKEN on the backend only. Use an HTTPS gateway accepting JSON with to and message fields and bearer authentication. In Users and roles, expand Set notification channels. Verify consent and ownership outside the app first. Saving replaces both settings. A blank phone disables SMS. Test a controlled number before enabling delivery.
- Admin reports aggregate the loaded requests by creation timestamp. Download PDF and Excel from Command center. Test display language and dark mode scheduling under Account.
- On Windows PowerShell set $env:AID_LOAD='1' before npm run test:integration to add a local 24-worker dashboard burst. The suite uses a temporary H2 database, simulated GPS, and a local SMS receiver. Test real phones, GPS permissions, map availability, sustained traffic and backups separately on staging.

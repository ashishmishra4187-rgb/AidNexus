# AidNexus field checks

## Offline and mobile

Run npm run build and npm run preview. Open the preview on localhost, or serve dist over HTTPS on the test phone. Vite development mode does not install the offline worker. Allow the first online load to finish before disconnecting. Reload with airplane mode on. Pan the Delhi overview and tap to read coordinates. Only major roads and rivers from the bundled OpenStreetMap extract are available. The map is for orientation only. It contains no live closures or routing.

Private screens require a server session check after reload. While signed in, disconnect and queue a test request or delivery change. Reconnect with the same account, refresh, and check that it appears exactly once. Test both languages, portrait, landscape, and larger system fonts on Android Chrome and iOS Safari.

To rebuild the Delhi overview, install pyosmium (Python package osmium) in a development environment and run python scripts/delhi-map.py from frontend. The source is ../backend/data/NewDelhi.osm.pbf. Map data © OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/copyright

## Navigation

Use a test assignment, an approved volunteer, a reachable routing server and a consenting passenger or pedestrian. Choose AidNexus for navigation. Grant location access and check GPS position, spoken instructions, route deviation, recentering, loss of connectivity, permission denial and stopping navigation. Confirm GPS activity stops when leaving the page. Run on physical devices before operational use.

## Notification providers

Configure the backend runtime environment through the deployment secret store. Do not put credentials in frontend variables or source control.

- SMS_URL must be an HTTPS JSON endpoint accepting to and message, a Bearer SMS_TOKEN and an Idempotency-Key header.
- Configure SPRING_MAIL_HOST, SPRING_MAIL_PORT, SPRING_MAIL_USERNAME, SPRING_MAIL_PASSWORD and MAIL_FROM. For authenticated STARTTLS use SPRING_MAIL_PROPERTIES_MAIL_SMTP_AUTH=true, SPRING_MAIL_PROPERTIES_MAIL_SMTP_STARTTLS_ENABLE=true and SPRING_MAIL_PROPERTIES_MAIL_SMTP_STARTTLS_REQUIRED=true.
- Use an isolated test database and verified opt-in test contacts only. Enable their channels in Users and Roles. Trigger a test request update and verify inbox and handset receipt. Gateway acceptance alone does not establish delivery.

## Forecast

Open Forecast and select a resource. The check uses 98 complete UTC days for 14 predictions with independent preceding 84-day windows. Each needs at least 14 days of demand and the evaluation period must contain demand. Error is in units per day. Current verification and confirmation statuses are used retrospectively. Review on representative history before relying on predictions.

## Automated checks

Run npm run test:integration with the packaged sibling backend, JDK 21 and Chrome installed. This uses an isolated database, local SMS and SMTP receivers and simulated GPS. Run npm run test:field for translation keys, forecast fixtures and offline browser tests on the production build. Use Node 26 for the TypeScript test imports.

During an active trip, load guidance online before disconnecting. OSRM can supply up to two alternate road routes. After two off-route fixes, guidance can switch to a previously downloaded path within 30 metres. It pauses outside coverage. This uses memory only and cannot calculate an arbitrary new route or see new closures offline. Reconnect for a fresh route. The offline startup overview remains separate.

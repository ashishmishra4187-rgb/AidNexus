# AidNexus

React and TypeScript web client for relief requests, supply coordination and delivery tracking. The Expo volunteer app lives in [mobile](mobile/README.md).

## Local development

Start the sibling Spring Boot project on port 8080. Run `npm ci` in this directory after cloning, then `npm run dev`. Open http://localhost:5173 and create a citizen account. Authenticated pages use the signed-in role. To create provider or volunteer accounts, an existing administrator grants those roles to registered citizens.

- [Full-stack workflow and test setup](INTEGRATION.md)
- [Netlify and Vercel preparation](DEPLOYMENT.md)
- [Volunteer app setup](mobile/README.md)

## Main workspaces

| Role | Entry | Main tasks |
| --- | --- | --- |
| Citizen | /citizen-home | Submit requests, choose a drop-off point, find shelters and confirm deliveries |
| Provider | /provider-overview | Register organizations, stock warehouses, manage vehicles and accept allocations |
| Admin | /command-center | Review requests, match stock, assign deliveries and monitor demand |
| Volunteer | /my-assignments | Check pickups, share a position and record deliveries |

The connected pages reuse shared components. The original prototype gallery at /demo/screens uses fictional data. Keep real account details out of the gallery.

## Checks

- `npm run lint` runs Oxlint.
- `npm run build` checks types and writes the web build to dist.
- `npm run test:integration` builds the site, launches the sibling backend with an isolated H2 database and runs Chrome against the production bundle. The test covers the main four-role workflow, screen navigation and offline submission. It requires a built backend JAR, Java 21 and Chrome.

The integration test blocks external browser requests. It cannot verify remote map tiles, delivery of real email or SMS, or a publicly hosted instance. The native app has a separate installation and build process.


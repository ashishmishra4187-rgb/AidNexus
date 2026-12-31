# AidNexus local integration

Start Spring Boot on port 8080. From the frontend directory, run `npm run dev` and open http://localhost:5173. If Vite chooses a different origin, configure Spring Boot's FRONTEND_ORIGIN to match it for WebSocket connections.

Vite proxies /api and /ws to Spring Boot in development and preview. The client defaults to /api. An optional VITE_API_BASE_URL can point to a different API host. For a static production build configure the hosting server to forward /api and /ws and serve index.html for client routes. Keep backend secrets out of Vite variables.

## Using the connected workspace

1. Register with a full name and choose Citizen, Volunteer or Provider / NGO. All accounts start with citizen access. Existing citizens without an application can apply from Account. Administrators receive a notification and can approve or reject applications in Users and roles. Approval revokes existing sessions. Sign in again to open the assigned workspace. Rejected applicants retain citizen access. Organization verification is a separate step.
2. In the admin workspace, create a resource if the catalogue is empty.
3. A provider registers an organization. An admin verifies it. The provider can then add a warehouse, receive stock and register a vehicle.
4. A citizen submits a request with a catalogue item, quantity, affected people and drop-off coordinates. The client sends the request through the idempotent sync endpoint. Pending submissions are recorded in the account's IndexedDB queue before posting.
5. The admin verifies the request, matches and reserves stock, then approves the allocation. The provider accepts it. The admin assigns a volunteer and a vehicle with sufficient capacity.
6. The volunteer dispatches the stock, starts the trip and records the delivered quantity. The citizen confirms receipt under Deliveries.

Each tab keeps its access token in sessionStorage and validates it through /me on reload. Refresh tokens stay in memory. After a reload, sign in again when the access token expires. If storage is unavailable, authentication lasts only until reload. Use Sign out to revoke the current session. The workspace Refresh button fetches current data without reloading. WebSocket notifications trigger query refreshes. Drafts are in memory and do not survive navigation or a refresh.

## Screen gallery

With npm run dev only, open /demo/screens to browse the original 48 prototypes separately. These use fictional records and simulated actions. Use fictional inputs only. The connected workspace consolidates related actions into role-specific pages. The connected version has its own offline queue, maps, analytics, and scenario controls. It uses live data and shared layouts, so screens may differ from the original Stitch mockups.

## Running the browser test

Use an installed Chrome browser, Java 21, and a built backend JAR in ../backend/target. Stop other processes using port 15173. From PowerShell in the frontend directory run the following, adjusting JAVA_HOME to the installed JDK.

```powershell
$env:JAVA_HOME = 'C:\Program Files\Microsoft\jdk-21.0.7.6-hotspot'
npm run test:integration
```

The test launches a separate Spring Boot process using an in-memory H2 database and a temporary admin. It runs a headless browser against a Vite preview on port 15173. It uses synthetic users and coordinates, and closes the test processes on completion. Use the default relative API base for this test.

## Offline operation and maps

The browser queues request submissions and delivery status transitions. It does not queue administrator actions, inventory changes or GPS readings. A network login is required. After reconnecting the app retries pending updates for the current user. Offline queue shows conflicts and allows explicit removal. Local records can contain sensitive data and remain on the device after logout. A new browser session cannot start from scratch without connectivity.

Recent volunteer positions are refreshed every 30 seconds during active trips. Location sharing requires an explicit click and device permission. Requests can also be entered by latitude and longitude. Base maps need connectivity and road routes require an OSRM server configured on the backend.

## Other platforms

See [deployment preparation](DEPLOYMENT.md) and [volunteer mobile setup](mobile/README.md).

## Adjustable glass workspace

The shared shell in src/components/ui/adjustable-glass-dashboard.tsx accepts the live navigation, header actions and routed page as React nodes. The app uses its existing React Router and React Query providers. Appearance changes last until the workspace unmounts. With npm run dev, /demo/glass opens the financial example supplied by @automateflows, using a local [Unsplash landscape](https://images.unsplash.com/photo-1470770841072-f978cf4d019e). The sample data is excluded from deployment.

This Vite project already uses TypeScript and Tailwind v4. components.json points the shadcn CLI at src/index.css and the @/components/ui alias. Keep reusable UI primitives in src/components/ui so shadcn additions resolve consistently and stay separate from role-specific screens. Run npx shadcn@latest add <component> from the frontend directory to add another component. The dashboard CSS is scoped in src/components/ui/glass.css.

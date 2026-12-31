# AidNexus Volunteer

This is a separate Expo React Native client for the volunteer role. It uses the same Spring Boot API as the website.

## Run

1. In this folder run `npm ci`.
2. Copy .env.example to .env.local and set EXPO_PUBLIC_API_URL to the reachable HTTPS API including /api. The phone's localhost points to the phone. Use a development host reachable from the device.
3. Run `npm start`. Open the project with a compatible Expo installation or development build.
4. Sign in as a volunteer assigned to a delivery. Pull to refresh or use Sync updates.

## Behavior

The app queues delivery state updates in SQLite before sending. Retry uses the original operation ID, version and time. Pending entries are separated by account. Resolve a conflict by checking the current assignment and discarding the obsolete pending update before entering a replacement. Signing out preserves pending changes. An initial network login is required. Tasks remain available in memory during a connection outage. Closing the app requires signing in again.

Location is shared once on request during an active trip with foreground permission. There is no background tracking. Refresh credentials are stored in Expo SecureStore. SQLite holds queued update payloads, not passwords or location histories.

## Verify

Run `npx expo export --platform android --platform ios` to check JavaScript bundles. Device checks still needed include denied location permission, a shared GPS fix, loss and recovery of connectivity, reopening with a pending update, signing in as a different volunteer, and version conflicts. Bundle export does not create signed native installers.


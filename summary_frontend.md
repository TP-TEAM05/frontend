# Frontend Standalone Report (reco/frontend)

Scope: This report covers [reco/frontend](.) only.

## 1) What this frontend is

This is a React + TypeScript single-page app that provides:

- session lifecycle UI (create, load, monitor),
- live vehicle monitoring (map + telemetry views),
- configuration UI for cars/controllers/sensors/firmware,
- manual control UI (gamepad-driven commands).

Core stack:

- React 18 + React Router
- Redux Toolkit state store
- WebSocket API integration
- Tailwind CSS UI
- Leaflet map rendering
- Nivo charts for session data visualization

Main references:

- [reco/frontend/src/App.tsx](src/App.tsx)
- [reco/frontend/src/state/store.ts](src/state/store.ts)
- [reco/frontend/src/sockets/sockets.ts](src/sockets/sockets.ts)
- [reco/frontend/src/pages](src/pages)

## 2) App structure and routing

Routes are defined in [reco/frontend/src/App.tsx](src/App.tsx):

- `/` home
- `/new-session`
- `/load-session`
- `/session/:id`
- `/manual-control`
- `/configuration/cars`
- `/configuration/controllers`
- detail routes for car/controller config

The app initializes:

- BrowserRouter,
- Redux Provider,
- global websocket hook via `useSockets()`.

## 3) State model

Global Redux store in [reco/frontend/src/state/store.ts](src/state/store.ts) contains slices:

- cars
- sessions
- firmwares
- controllers
- sensors
- socketOpen
- manualControl

Key behavior:

- sessions are persisted to localStorage from slice reducers,
- session live/historical measurements are maintained in `sessionSlice`,
- manual control session status is tracked in `manualControlSlice`.

## 4) WebSocket integration model

WebSocket transport is centralized in [reco/frontend/src/sockets/sockets.ts](src/sockets/sockets.ts):

- connection endpoint from env: `REACT_APP_WS_SERVER_GO`,
- outbound message queue while socket is not open,
- namespace-based dispatching for incoming messages.

On connect, frontend immediately requests initial datasets:

- `car/list`
- `session/list`
- `firmware/list`

Namespace handler mapping is built in [reco/frontend/src/sockets/useNamespacesMapping.ts](src/sockets/useNamespacesMapping.ts), with handlers for:

- car
- session
- controller
- sensor
- firmware
- manual_control

## 5) Data flow in UI features

### Session monitoring

- live updates are consumed from dynamic endpoints `session/live/{id}` in [reco/frontend/src/sockets/sessions.ts](src/sockets/sessions.ts),
- each live packet updates per-car state and history in [reco/frontend/src/state/sessionSlice.ts](src/state/sessionSlice.ts),
- map rendering in [reco/frontend/src/components/MapView.tsx](src/components/MapView.tsx) uses Leaflet markers and heading-based icon rotation,
- session history view requests `session/measurements` and stores sampled historical data.

### Manual control

- UI in [reco/frontend/src/components/ManualControl.tsx](src/components/ManualControl.tsx),
- reads gamepad input via custom hook,
- sends `manual_control/send_command` messages periodically when command delta exceeds threshold.

### Configuration domain

- CRUD-style socket actions for cars/controllers/sensors/firmware are encapsulated in socket modules under [reco/frontend/src/sockets](src/sockets).

## 6) Build and deployment behavior

- Development: CRA scripts (`yarn start`, `yarn build`, `yarn test`) from [reco/frontend/package.json](package.json).
- Production image: multi-stage Docker build with static Nginx serving in [reco/frontend/Dockerfile](Dockerfile).
- Nginx config serves SPA fallback (`try_files ... /index.html`) in [reco/frontend/default.conf](default.conf).

## 7) Notable observations and risks

### P0/P1

1. WebSocket endpoint default appears potentially mismatched
- `.env` points to `ws://localhost:5000/ws` in [reco/frontend/.env](.env), while backend code (outside this report) commonly runs on different port defaults.

2. `manager.onopen` is assigned in multiple places
- queue flush handler and hook setup both assign onopen in [reco/frontend/src/sockets/sockets.ts](src/sockets/sockets.ts), which can create subtle lifecycle coupling.

3. Manual control effect dependency suppression
- send loop effect intentionally omits `controls` from dependency list in [reco/frontend/src/components/ManualControl.tsx](src/components/ManualControl.tsx); this may risk stale closures depending on hook behavior.

### P2

4. Very broad CSP policy
- Nginx CSP currently allows `'unsafe-inline'` and broad sources in [reco/frontend/default.conf](default.conf).

5. Some debug logs are still present
- console logs in websocket and manual control paths may add noise in production.

## 8) How it relates to the rest of the system

This frontend is the operator-facing layer for the cloud services: it talks to backend over WebSocket/HTTP and reflects backend session, car, and control state in real time. Through backend and car-integration, frontend actions (especially manual control) propagate all the way to ROS2 vehicle control topics, while telemetry from ROS2 flows back to the same UI as live map and measurement data.

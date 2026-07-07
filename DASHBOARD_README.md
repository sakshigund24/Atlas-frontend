# ATLAS — Smart Traffic Management Dashboard

This adds a **real-time dashboard** on top of your existing RL simulation
(`agents/`, `simulations/`, `config.py`, `train.py`, `test.py`). None of
those files were changed — everything new lives in `backend/` and `frontend/`.

```
ATLAS-main/
├── agents/            ← unchanged (your QAgent)
├── simulations/        ← unchanged (TrafficEnv / MultiAgentEnv)
├── config.py            ← unchanged
├── train.py / test.py   ← unchanged
├── backend/             ← NEW: FastAPI layer wrapping the RL sim
│   ├── sim_manager.py    (runs the env+agents loop, builds dashboard state)
│   └── main.py           (REST + WebSocket API)
└── frontend/            ← NEW: React + Vite + Tailwind dashboard
```

## Why a backend was added

Your ZIP had no REST/WebSocket layer yet (`fastapi`/`uvicorn` were listed
in `requirements.txt` but not used anywhere). The dashboard needs to read
live junction state, so `backend/` was added to expose your existing
`MultiAgentEnv` + `QAgent` classes over HTTP — it imports and drives them
directly, it doesn't reimplement any RL logic.

## Junction mapping

Based on `simulations/multi_env.py`'s `connections`, and your project's
real-world layout:

| Env ID | Direction | Real junction |
|--------|-----------|----------------|
| J0 | Central | Andheri – WEH × SV Road |
| J1 | North | Next major signal north on WEH |
| J4 | South | Next major signal south on WEH |
| J3 | East | Major junction feeding the eastern side |
| J2 | West | Major junction feeding the western side |

## Running it

**1. Backend** (from the project root):
```bash
pip install -r requirements.txt   # fastapi, uvicorn already listed
uvicorn backend.main:app --reload --port 8000
```

**2. Frontend**:
```bash
cd frontend
npm install
cp .env.example .env      # points to http://localhost:8000 by default
npm run dev
```
Open http://localhost:5173.

If the backend isn't running, the dashboard automatically falls back to
mock data (`frontend/src/data/mockData.js`) so the UI still works standalone.

## What's real vs. mocked right now

- **Real, live from your RL sim**: all 5 junctions' queues, phases, signal
  timers, Q-learning epsilon/confidence, rewards, city-wide overview
  metrics, analytics history, the AI decision log (fires whenever an
  agent changes phase), and the inter-junction communication log (fires
  on the same adjacency graph as `env.connections`).
- **Mocked / simulated for demo purposes** (clearly the domain of future
  work, not RL): average speed and average waiting time are *derived
  estimates* from queue length (SUMO/TraCI will give you real values
  later — just replace the formulas in `backend/sim_manager.py::_junction_metrics`).
  The floating control buttons (heavy traffic, rush hour, ambulance,
  accident, rain, night mode) inject synthetic events into the queues —
  swap these for real TraCI calls when you wire in SUMO.
- **Reserved, not yet wired**: the "LIVE SUMO SIMULATION" panel
  (`frontend/src/components/MapPanel.jsx`) is an empty, styled container
  with an `id="sumo-feed-slot"` — drop your SUMO GUI stream, TraCI-driven
  canvas, or video feed in there later with no layout changes needed.

## Migrating to live SUMO/TraCI

1. In `backend/sim_manager.py`, replace `MultiAgentEnv()` internals (or
   swap in a TraCI-backed environment) — the dashboard only depends on
   the `env.junctions[j].queues` / `.current_phase` interface already
   used by your code, so as long as that shape is preserved, nothing in
   `backend/main.py` or the frontend needs to change.
2. Feed real Q-tables from `train.py`'s trained agents instead of fresh
   `QAgent` instances, if you want the dashboard to reflect a trained
   policy rather than live online learning.
3. Point `MapPanel.jsx`'s `#sumo-feed-slot` at your SUMO GUI stream.

## Tech stack

React 18 + Vite, Tailwind CSS, Framer Motion, Recharts, Lucide icons,
Axios, React Router — dark, glassmorphic, neon blue/cyan/green "smart
city command center" theme, per the brief.

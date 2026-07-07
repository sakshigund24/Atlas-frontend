"""
ATLAS Dashboard API
--------------------
FastAPI layer on top of the existing RL simulation (agents/, simulations/,
config.py — none of which are modified). Run with:

    uvicorn backend.main:app --reload --port 8000

from the project root.
"""

from contextlib import asynccontextmanager

from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware

from sim_manager import SimulationManager

sim = SimulationManager()


@asynccontextmanager
async def lifespan(app: FastAPI):
    import asyncio
    task = asyncio.create_task(sim.loop())
    yield
    task.cancel()


app = FastAPI(title="ATLAS Smart Traffic Management API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
async def health():
    return {"ok": True, "service": "ATLAS Traffic API"}


@app.get("/api/status")
async def get_status():
    return sim.status()


@app.get("/api/overview")
async def get_overview():
    return sim.overview()


@app.get("/api/junctions")
async def get_junctions():
    return [sim.junction_payload(j) for j in sim.env.junctions]


@app.get("/api/junctions/{junction_id}")
async def get_junction_detail(junction_id: str):
    if junction_id not in sim.env.junctions:
        return {"error": "junction not found"}
    return sim.junction_detail(junction_id)


@app.get("/api/analytics/history")
async def get_history():
    return sim.analytics_history()


@app.get("/api/communications")
async def get_communications():
    return sim.communications()


@app.get("/api/ai-decisions")
async def get_ai_decisions():
    return sim.ai_decisions()


@app.post("/api/simulation/start")
async def start_sim():
    await sim.start()
    return sim.status()


@app.post("/api/simulation/pause")
async def pause_sim():
    await sim.pause()
    return sim.status()


@app.post("/api/simulation/reset")
async def reset_sim():
    await sim.reset()
    return sim.status()


@app.post("/api/simulation/emergency/{value}")
async def set_emergency(value: bool):
    await sim.set_emergency(value)
    return sim.status()


@app.post("/api/events/{event_type}")
async def trigger_event(event_type: str):
    valid = {"heavy_traffic", "rush_hour", "inject_ambulance", "accident", "rain", "night_mode"}
    if event_type not in valid:
        return {"error": f"unknown event '{event_type}'", "valid_events": list(valid)}
    await sim.trigger_event(event_type)
    return {"triggered": event_type, "status": sim.status()}


@app.websocket("/ws/live")
async def ws_live(websocket: WebSocket):
    await websocket.accept()
    sim.subscribers.add(websocket)
    try:
        await websocket.send_json(sim.snapshot())
        while True:
            await websocket.receive_text()  # keep-alive / ignore inbound pings
    except WebSocketDisconnect:
        pass
    finally:
        sim.subscribers.discard(websocket)

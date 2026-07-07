import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { WS_URL } from '../api/axiosClient'
import { getOverview, getAnalyticsHistory } from '../services/trafficService'
import { getJunctions } from '../services/junctionService'
import { getCommunications } from '../services/communicationService'
import { getAIDecisions } from '../services/signalService'
import { getStatus, startSimulation, pauseSimulation, resetSimulation, setEmergencyMode, triggerEvent } from '../services/simulationService'
import { MOCK_HISTORY } from '../data/mockData'

const SimulationContext = createContext(null)

export function useSimulation() {
  const ctx = useContext(SimulationContext)
  if (!ctx) throw new Error('useSimulation must be used within SimulationProvider')
  return ctx
}

let toastId = 0

export function SimulationProvider({ children }) {
  const [status, setStatus] = useState(null)
  const [overview, setOverview] = useState(null)
  const [junctions, setJunctions] = useState([])
  const [communications, setCommunications] = useState([])
  const [aiDecisions, setAIDecisions] = useState([])
  const [history, setHistory] = useState(MOCK_HISTORY)
  const [isMock, setIsMock] = useState(true)
  const [theme, setTheme] = useState('dark')
  const [toasts, setToasts] = useState([])

  const wsRef = useRef(null)
  const pollRef = useRef(null)

  const pushToast = useCallback((message, variant = 'info') => {
    const id = ++toastId
    setToasts((t) => [...t, { id, message, variant }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4500)
  }, [])

  const prevCommLen = useRef(0)
  const prevAILen = useRef(0)

  // Merge a full "snapshot" object (from WS or REST) into state.
  const applySnapshot = useCallback((snap, mock) => {
    if (!snap) return
    if (snap.status) setStatus(snap.status)
    if (snap.overview) setOverview(snap.overview)
    if (snap.junctions) setJunctions(snap.junctions)
    if (snap.communications) {
      setCommunications(snap.communications)
      if (snap.communications.length > prevCommLen.current && prevCommLen.current > 0) {
        pushToast('Traffic rerouted between junctions', 'info')
      }
      prevCommLen.current = snap.communications.length
    }
    if (snap.ai_decisions) {
      setAIDecisions(snap.ai_decisions)
      if (snap.ai_decisions.length > prevAILen.current && prevAILen.current > 0) {
        pushToast('Signal updated by AI controller', 'success')
      }
      prevAILen.current = snap.ai_decisions.length
    }
    setIsMock(!!mock)
  }, [pushToast])

  const fetchAll = useCallback(async () => {
    const [o, j, c, a, s, h] = await Promise.all([
      getOverview(), getJunctions(), getCommunications(), getAIDecisions(), getStatus(), getAnalyticsHistory(),
    ])
    setOverview(o.data)
    setJunctions(j.data)
    setCommunications(c.data)
    setAIDecisions(a.data)
    setStatus(s.data)
    setHistory(h.data)
    setIsMock(o.isMock)
  }, [])

  // Try WebSocket first for realtime push; fall back to REST polling.
  useEffect(() => {
    fetchAll()

    let cancelled = false
    try {
      const ws = new WebSocket(WS_URL)
      wsRef.current = ws
      ws.onmessage = (evt) => {
        try {
          const snap = JSON.parse(evt.data)
          applySnapshot(snap, false)
        } catch { /* ignore malformed frame */ }
      }
      ws.onerror = () => {
        if (!cancelled && !pollRef.current) startPolling()
      }
      ws.onclose = () => {
        if (!cancelled && !pollRef.current) startPolling()
      }
    } catch {
      startPolling()
    }

    function startPolling() {
      pollRef.current = setInterval(async () => {
        const [o, j, c, a, s] = await Promise.all([
          getOverview(), getJunctions(), getCommunications(), getAIDecisions(), getStatus(),
        ])
        applySnapshot({ overview: o.data, junctions: j.data, communications: c.data, ai_decisions: a.data, status: s.data }, o.isMock)
      }, 2500)
    }

    return () => {
      cancelled = true
      wsRef.current?.close()
      if (pollRef.current) clearInterval(pollRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Periodically refresh chart history (not part of the WS snapshot payload rate-limiting).
  useEffect(() => {
    const id = setInterval(async () => {
      const h = await getAnalyticsHistory()
      setHistory(h.data)
    }, 3000)
    return () => clearInterval(id)
  }, [])

  const controls = {
    start: async () => { const r = await startSimulation(); setStatus(r.data); pushToast('Simulation started', 'success') },
    pause: async () => { const r = await pauseSimulation(); setStatus(r.data); pushToast('Simulation paused', 'info') },
    reset: async () => { const r = await resetSimulation(); setStatus(r.data); pushToast('Simulation reset', 'info'); fetchAll() },
    toggleEmergency: async () => {
      const next = !(status?.emergency_mode)
      const r = await setEmergencyMode(next)
      setStatus(r.data)
      pushToast(next ? 'Emergency mode activated' : 'Emergency mode deactivated', next ? 'danger' : 'info')
    },
    fireEvent: async (eventType, label) => {
      await triggerEvent(eventType)
      pushToast(label || `${eventType.replace('_', ' ')} triggered`, 'warning')
    },
  }

  const value = {
    status, overview, junctions, communications, aiDecisions, history,
    isMock, theme, setTheme, toasts, controls,
  }

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>
}

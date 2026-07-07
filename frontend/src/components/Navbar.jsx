import { useEffect, useState } from 'react'
import { Radio, Play, Pause, RotateCcw, Siren, Settings, Sun, Moon, WifiOff } from 'lucide-react'
import { useSimulation } from '../contexts/SimulationContext'

export default function Navbar() {
  const { status, controls, isMock, theme, setTheme } = useSimulation()
  const [clock, setClock] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setClock(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="glass-panel !rounded-none sm:!rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-neon-blue to-neon-green flex items-center justify-center shadow-glow">
          <Radio size={18} className="text-base-950" />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-display font-bold text-slate-100 tracking-wide text-sm">ATLAS</span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400">Smart Traffic Management System</span>
        </div>
        {isMock && (
          <span className="badge badge-medium flex items-center gap-1 ml-2">
            <WifiOff size={10} /> Mock Data
          </span>
        )}
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex flex-col items-end leading-tight">
          <span className="text-xs font-mono text-slate-300">{clock.toLocaleTimeString()}</span>
          <span className={`text-[10px] font-mono ${status?.running ? 'text-neon-green' : 'text-slate-500'}`}>
            {status?.running ? '● RUNNING' : '○ STOPPED'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button onClick={controls.start} className="btn-control !border-neon-green/30 hover:!border-neon-green/60">
            <Play size={13} /> Start
          </button>
          <button onClick={controls.pause} className="btn-control">
            <Pause size={13} /> Pause
          </button>
          <button onClick={controls.reset} className="btn-control">
            <RotateCcw size={13} /> Reset
          </button>
          <button
            onClick={controls.toggleEmergency}
            className={`btn-control ${status?.emergency_mode ? '!border-neon-red/60 !text-neon-red' : ''}`}
          >
            <Siren size={13} /> Emergency
          </button>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="btn-control"
            title="Theme toggle (dashboard is optimized for dark mode)"
          >
            {theme === 'dark' ? <Moon size={13} /> : <Sun size={13} />}
          </button>
          <button className="btn-control">
            <Settings size={13} />
          </button>
        </div>
      </div>
    </header>
  )
}

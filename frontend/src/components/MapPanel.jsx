import { motion } from 'framer-motion'
import { Radar, Satellite } from 'lucide-react'
import { useSimulation } from '../contexts/SimulationContext'

// Reserved container for the live SUMO simulation feed.
// Later, drop an embedded SUMO GUI stream, a TraCI-fed canvas render,
// or an MJPEG/video feed <img>/<video> tag directly inside
// #sumo-feed-slot below — no other layout changes required.
export default function MapPanel() {
  const { status } = useSimulation()

  return (
    <div className="glass-panel p-4 h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-display text-sm font-semibold text-slate-200 tracking-wide flex items-center gap-2">
          <Satellite size={15} className="text-neon-cyan" /> LIVE SUMO SIMULATION
        </h2>
        <span className={`badge ${status?.running ? 'badge-low' : 'badge-medium'}`}>
          {status?.running ? 'STREAMING' : 'STANDBY'}
        </span>
      </div>

      <div
        id="sumo-feed-slot"
        className="relative flex-1 rounded-xl border border-white/[0.06] bg-black/40 overflow-hidden flex items-center justify-center min-h-[220px]"
      >
        <div className="absolute inset-0 bg-grid bg-grid opacity-40" />
        <motion.div
          className="absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-neon-cyan/60 to-transparent"
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <div className="relative z-10 flex flex-col items-center gap-2 text-center px-4">
          <Radar size={32} className="text-neon-cyan/70 animate-pulse-slow" />
          <p className="text-xs font-mono text-slate-400">
            SUMO / TraCI feed not yet connected.
          </p>
          <p className="text-[11px] text-slate-500 max-w-xs">
            This container is reserved for the embedded SUMO GUI stream or
            TraCI-driven canvas render. Junction states shown elsewhere on
            this dashboard already reflect live simulation data.
          </p>
        </div>
      </div>
    </div>
  )
}

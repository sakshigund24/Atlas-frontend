import { useState } from 'react'
import JunctionCard from './JunctionCard'
import JunctionModal from './JunctionModal'
import { useSimulation } from '../contexts/SimulationContext'

function byDirection(junctions, direction) {
  return junctions.find((j) => j.direction === direction)
}

export default function JunctionGrid() {
  const { junctions } = useSimulation()
  const [selected, setSelected] = useState(null)

  const north = byDirection(junctions, 'North')
  const south = byDirection(junctions, 'South')
  const east = byDirection(junctions, 'East')
  const west = byDirection(junctions, 'West')
  const central = byDirection(junctions, 'Central')

  return (
    <div className="glass-panel p-4 sm:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-sm font-semibold text-slate-200 tracking-wide">JUNCTION CONTROL NETWORK</h2>
        <span className="text-[10px] font-mono text-slate-500">5 signals · adjacent-signal comms active</span>
      </div>

      <div className="relative flex-1 flex flex-col items-center justify-center gap-3">
        {/* connecting lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(34,211,238,0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(34,211,238,0.15)" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>

        <JunctionCard junction={north} onClick={() => setSelected(north)} className="relative z-10" />

        <div className="flex items-center gap-6 sm:gap-10 relative z-10">
          <JunctionCard junction={west} onClick={() => setSelected(west)} />
          <JunctionCard
            junction={central}
            onClick={() => setSelected(central)}
            className="!w-48 sm:!w-52 glow-border scale-105"
          />
          <JunctionCard junction={east} onClick={() => setSelected(east)} />
        </div>

        <JunctionCard junction={south} onClick={() => setSelected(south)} className="relative z-10" />
      </div>

      {selected && <JunctionModal junction={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

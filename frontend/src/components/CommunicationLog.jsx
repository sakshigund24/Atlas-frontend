import { useEffect, useRef } from 'react'
import { Terminal } from 'lucide-react'
import { useSimulation } from '../contexts/SimulationContext'

const TYPE_COLOR = {
  TRAFFIC_HANDOFF: 'text-neon-cyan',
  ACK: 'text-neon-green',
  EMERGENCY: 'text-neon-red',
}

export default function CommunicationLog() {
  const { communications } = useSimulation()
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [communications])

  return (
    <div className="glass-panel p-4 h-full flex flex-col">
      <h2 className="font-display text-sm font-semibold text-slate-200 tracking-wide flex items-center gap-2 mb-3">
        <Terminal size={15} className="text-neon-green" /> COMMUNICATION LOG
      </h2>
      <div ref={scrollRef} className="flex-1 overflow-y-auto rounded-lg bg-black/40 border border-white/[0.06] p-3 flex flex-col gap-1.5">
        {communications.length === 0 && (
          <p className="terminal-line text-slate-600">No inter-junction traffic yet. Start the simulation to see live handoffs.</p>
        )}
        {communications.map((c, i) => (
          <div key={i} className="terminal-line">
            <span className="text-slate-600">[{c.time}]</span>{' '}
            <span className="text-neon-blue">{c.from}</span>
            <span className="text-slate-600"> → </span>
            <span className="text-neon-cyan">{c.to}</span>
            <span className={`ml-2 ${TYPE_COLOR[c.type] || 'text-slate-400'}`}>{c.type}</span>
            <div className="text-slate-400 pl-3">{c.message}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

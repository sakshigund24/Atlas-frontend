import { motion } from 'framer-motion'
import { Siren, Cpu, TriangleAlert } from 'lucide-react'
import { congestionBadgeClass, formatNumber } from '../utils/formatters'

export default function JunctionCard({ junction, onClick, className = '' }) {
  if (!junction) return null
  const isNS = junction.signal_state === 'NS'

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className={`glass-panel text-left p-3 w-40 sm:w-44 transition-all duration-300 hover:shadow-glow
        ${junction.emergency ? 'border-neon-red/50 shadow-glow-red' : 'hover:border-neon-cyan/30'} ${className}`}
    >
      <div className="flex items-center justify-between mb-1">
        <span className="text-[10px] uppercase tracking-wider text-slate-400">{junction.direction}</span>
        {junction.emergency && <Siren size={13} className="text-neon-red animate-pulse" />}
        {junction.accident && !junction.emergency && <TriangleAlert size={13} className="text-neon-amber" />}
      </div>

      <h3 className="text-xs font-semibold text-slate-100 leading-tight mb-2 line-clamp-2">{junction.name}</h3>

      <div className="flex items-center gap-2 mb-2">
        <span className={`w-2.5 h-2.5 rounded-full ${isNS ? 'bg-neon-green' : 'bg-neon-red'} shadow-glow-green`} />
        <span className="text-[11px] font-mono text-slate-300">{junction.signal_state} · {formatNumber(junction.signal_countdown, 0)}s</span>
      </div>

      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[11px] font-mono text-slate-400 mb-2">
        <span>Veh: <span className="text-slate-200">{junction.vehicle_count}</span></span>
        <span>Wait: <span className="text-slate-200">{formatNumber(junction.avg_waiting_time, 0)}s</span></span>
        <span>Green: <span className="text-slate-200">{formatNumber(junction.green_time, 0)}s</span></span>
        <span>Spd: <span className="text-slate-200">{formatNumber(junction.avg_speed, 0)}</span></span>
      </div>

      <div className="flex items-center justify-between">
        <span className={`badge ${congestionBadgeClass(junction.congestion)}`}>{junction.congestion}</span>
        <span className="flex items-center gap-1 text-[10px] text-neon-cyan">
          <Cpu size={11} /> {formatNumber(junction.ai_confidence, 0)}%
        </span>
      </div>
    </motion.button>
  )
}

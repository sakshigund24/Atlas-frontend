import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, Siren } from 'lucide-react'
import { getJunctionDetail } from '../services/junctionService'
import { congestionBadgeClass, formatNumber } from '../utils/formatters'

export default function JunctionModal({ junction, onClose }) {
  const [detail, setDetail] = useState(junction)

  useEffect(() => {
    let mounted = true
    getJunctionDetail(junction.id).then(({ data }) => { if (mounted) setDetail(data) })
    const id = setInterval(async () => {
      const { data } = await getJunctionDetail(junction.id)
      if (mounted) setDetail(data)
    }, 2500)
    return () => { mounted = false; clearInterval(id) }
  }, [junction.id])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="glass-panel glow-border max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6"
          initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.94, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">{detail.direction} Junction</span>
              <h2 className="font-display text-lg font-semibold text-slate-100">{detail.name}</h2>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-100 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            <span className={`badge ${congestionBadgeClass(detail.congestion)}`}>{detail.congestion} congestion</span>
            {detail.emergency && <span className="badge badge-severe flex items-center gap-1"><Siren size={11} /> Emergency</span>}
            <span className="badge badge-low">AI: {detail.ai_status}</span>
            <span className="badge badge-medium">Phase: {detail.signal_state}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {(detail.incoming_roads || []).map((r) => (
              <div key={r.road} className="glass-panel p-3">
                <div className="text-[10px] uppercase text-slate-400 mb-1">{r.road}</div>
                <div className="text-lg font-display text-neon-cyan">{r.vehicles}</div>
                <div className="text-[10px] text-slate-500">+{r.predicted_incoming} predicted</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5 text-xs font-mono text-slate-400">
            <div>Current timer: <span className="text-slate-200">{formatNumber(detail.signal_countdown, 1)}s</span></div>
            <div>Green time: <span className="text-slate-200">{formatNumber(detail.green_time, 1)}s</span></div>
            <div>Priority lane: <span className="text-slate-200">{detail.priority_lane}</span></div>
            <div>Algorithm: <span className="text-slate-200">{detail.current_algorithm}</span></div>
            <div>Epsilon (exploration): <span className="text-slate-200">{detail.epsilon}</span></div>
            <div>Last reward: <span className="text-slate-200">{detail.last_reward}</span></div>
          </div>

          <div className="glass-panel p-4 mb-5 border-neon-violet/20">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-neon-violet" />
              <span className="text-xs font-semibold text-slate-200">AI Recommendation</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{detail.ai_recommendation}</p>
          </div>

          {detail.signal_timeline?.length > 0 && (
            <div>
              <h3 className="text-xs font-semibold text-slate-300 mb-2 uppercase tracking-wide">Signal Change Timeline</h3>
              <div className="flex flex-col gap-1.5">
                {detail.signal_timeline.map((t, i) => (
                  <div key={i} className="flex items-center justify-between text-[11px] font-mono terminal-line border-l-2 border-neon-cyan/30 pl-2">
                    <span>Tick {t.tick}</span>
                    <span className="text-slate-300">{t.phase}</span>
                    <span className="text-neon-cyan">{t.green_time}s</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

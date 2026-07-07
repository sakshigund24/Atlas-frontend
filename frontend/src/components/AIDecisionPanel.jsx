import { motion } from 'framer-motion'
import { BrainCircuit } from 'lucide-react'
import { useSimulation } from '../contexts/SimulationContext'

export default function AIDecisionPanel() {
  const { aiDecisions } = useSimulation()
  const items = [...aiDecisions].reverse()

  return (
    <div className="glass-panel p-4 h-full flex flex-col">
      <h2 className="font-display text-sm font-semibold text-slate-200 tracking-wide flex items-center gap-2 mb-3">
        <BrainCircuit size={15} className="text-neon-violet" /> AI DECISION PANEL
      </h2>
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1">
        {items.length === 0 && (
          <p className="text-xs text-slate-600">Waiting for the Q-learning controller to make its first decision…</p>
        )}
        {items.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-panel p-3 border-neon-violet/15"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold text-slate-200">{d.junction}</span>
              <span className="text-[10px] font-mono text-slate-500">{d.time}</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-2">{d.message}</p>
            {(d.predicted_reduction !== null && d.predicted_reduction !== undefined) && (
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <span className="text-neon-green">↓ {d.predicted_reduction}% predicted wait reduction</span>
                <span className="text-neon-cyan">{d.confidence}% confidence</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

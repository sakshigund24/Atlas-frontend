import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Info, AlertTriangle, XCircle } from 'lucide-react'
import { useSimulation } from '../contexts/SimulationContext'

const VARIANT = {
  success: { icon: CheckCircle2, class: 'border-neon-green/40 text-neon-green' },
  info: { icon: Info, class: 'border-neon-cyan/40 text-neon-cyan' },
  warning: { icon: AlertTriangle, class: 'border-neon-amber/40 text-neon-amber' },
  danger: { icon: XCircle, class: 'border-neon-red/40 text-neon-red' },
}

export default function ToastContainer() {
  const { toasts } = useSimulation()

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-72">
      <AnimatePresence>
        {toasts.map((t) => {
          const v = VARIANT[t.variant] || VARIANT.info
          const Icon = v.icon
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className={`glass-panel px-3 py-2.5 flex items-center gap-2 border ${v.class}`}
            >
              <Icon size={16} />
              <span className="text-xs text-slate-200">{t.message}</span>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

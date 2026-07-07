import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect } from 'react'
import { formatNumber } from '../utils/formatters'

function AnimatedNumber({ value, decimals = 0, suffix = '' }) {
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, (v) => `${formatNumber(v, decimals)}${suffix}`)

  useEffect(() => {
    const controls = animate(mv, value ?? 0, { duration: 0.9, ease: 'easeOut' })
    return controls.stop
  }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  return <motion.span>{rounded}</motion.span>
}

export default function StatCard({ icon: Icon, label, value, decimals = 0, suffix = '', trend, accent = 'cyan' }) {
  const accentClass = {
    cyan: 'text-neon-cyan',
    green: 'text-neon-green',
    blue: 'text-neon-blue',
    amber: 'text-neon-amber',
    red: 'text-neon-red',
  }[accent]

  return (
    <motion.div
      className="stat-card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium">{label}</span>
        {Icon && <Icon size={16} className={accentClass} />}
      </div>
      <div className={`text-2xl font-display font-semibold ${accentClass}`}>
        <AnimatedNumber value={value} decimals={decimals} suffix={suffix} />
      </div>
      {trend !== undefined && (
        <div className={`text-[11px] font-mono ${trend >= 0 ? 'text-neon-green' : 'text-neon-red'}`}>
          {trend >= 0 ? '▲' : '▼'} {Math.abs(trend)}% vs last cycle
        </div>
      )}
    </motion.div>
  )
}

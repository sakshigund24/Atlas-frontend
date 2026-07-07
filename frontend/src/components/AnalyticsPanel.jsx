import MiniAreaChart from '../charts/MiniAreaChart'
import { useSimulation } from '../contexts/SimulationContext'

const METRICS = [
  { key: 'vehicle_count', label: 'Vehicle Count', color: 'cyan' },
  { key: 'avg_waiting_time', label: 'Avg Waiting Time', color: 'amber' },
  { key: 'queue_length', label: 'Queue Length', color: 'blue' },
  { key: 'throughput', label: 'Throughput', color: 'green' },
  { key: 'avg_speed', label: 'Average Speed', color: 'green' },
  { key: 'congestion', label: 'Congestion', color: 'red' },
]

export default function AnalyticsPanel() {
  const { history } = useSimulation()

  return (
    <div className="glass-panel p-4 h-full flex flex-col gap-3 overflow-y-auto">
      <h2 className="font-display text-sm font-semibold text-slate-200 tracking-wide">LIVE ANALYTICS</h2>
      <div className="flex flex-col gap-4">
        {METRICS.map((m) => {
          const series = history?.[m.key] || []
          const latest = series[series.length - 1]
          return (
            <div key={m.key}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase tracking-wider text-slate-400">{m.label}</span>
                <span className="text-xs font-mono text-slate-200">{latest ?? '--'}</span>
              </div>
              <MiniAreaChart data={series} color={m.color} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

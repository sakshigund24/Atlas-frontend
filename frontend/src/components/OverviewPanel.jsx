import { Car, Clock, Gauge, Activity, TrafficCone, ListOrdered, Cpu } from 'lucide-react'
import StatCard from './StatCard'
import { useSimulation } from '../contexts/SimulationContext'

export default function OverviewPanel() {
  const { overview } = useSimulation()

  return (
    <div className="glass-panel p-4 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-semibold text-slate-200 tracking-wide">CITY OVERVIEW</h2>
        <span className="badge badge-low">{overview?.ai_mode_status || 'Standby'}</span>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <StatCard icon={Car} label="Total Vehicles" value={overview?.total_vehicles} accent="cyan" />
        <StatCard icon={Clock} label="Avg Waiting Time" value={overview?.avg_waiting_time} decimals={1} suffix="s" accent="amber" />
        <StatCard icon={Gauge} label="Average Speed" value={overview?.avg_speed} decimals={1} suffix=" km/h" accent="green" />
        <StatCard icon={Activity} label="Throughput" value={overview?.throughput} suffix=" veh/cycle" accent="blue" />
        <StatCard icon={TrafficCone} label="Congestion Index" value={overview?.congestion_index} decimals={1} suffix="%" accent="red" />
        <StatCard icon={ListOrdered} label="Avg Queue Length" value={overview?.avg_queue_length} decimals={1} accent="cyan" />
      </div>

      <div className="mt-1 glass-panel p-3 flex items-center gap-3 border-neon-green/20">
        <div className="relative">
          <Cpu size={20} className="text-neon-green" />
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-neon-green pulse-ring" />
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-neon-green" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider text-slate-400">AI Mode</span>
          <span className="text-xs font-medium text-slate-200">{overview?.ai_mode || 'Reinforcement Learning'}</span>
        </div>
      </div>
    </div>
  )
}

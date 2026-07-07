import { motion } from 'framer-motion'
import { CarFront, Clock4, Ambulance, TriangleAlert, CloudRain, Moon } from 'lucide-react'
import { useSimulation } from '../contexts/SimulationContext'

const EVENTS = [
  { key: 'heavy_traffic', label: 'Heavy Traffic', icon: CarFront, message: 'Heavy traffic injected' },
  { key: 'rush_hour', label: 'Rush Hour', icon: Clock4, message: 'Rush hour scenario activated' },
  { key: 'inject_ambulance', label: 'Inject Ambulance', icon: Ambulance, message: 'Emergency Vehicle Detected' },
  { key: 'accident', label: 'Accident', icon: TriangleAlert, message: 'Accident reported' },
  { key: 'rain', label: 'Rain', icon: CloudRain, message: 'Weather updated' },
  { key: 'night_mode', label: 'Night Mode', icon: Moon, message: 'Night mode toggled' },
]

export default function FloatingControls() {
  const { controls } = useSimulation()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 glass-panel glow-border px-3 py-2 flex flex-wrap justify-center gap-2 max-w-[95vw]"
    >
      {EVENTS.map((e) => (
        <button
          key={e.key}
          onClick={() => controls.fireEvent(e.key, e.message)}
          className="btn-control"
        >
          <e.icon size={13} /> {e.label}
        </button>
      ))}
    </motion.div>
  )
}

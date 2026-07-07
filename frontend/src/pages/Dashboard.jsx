import OverviewPanel from '../components/OverviewPanel'
import JunctionGrid from '../components/JunctionGrid'
import AnalyticsPanel from '../components/AnalyticsPanel'
import MapPanel from '../components/MapPanel'
import CommunicationLog from '../components/CommunicationLog'
import AIDecisionPanel from '../components/AIDecisionPanel'

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
      <div className="xl:col-span-3 order-1">
        <OverviewPanel />
      </div>

      <div className="xl:col-span-6 order-2 flex flex-col gap-4">
        <div className="min-h-[420px]">
          <JunctionGrid />
        </div>
        <div className="min-h-[280px]">
          <MapPanel />
        </div>
      </div>

      <div className="xl:col-span-3 order-3">
        <AnalyticsPanel />
      </div>

      <div className="xl:col-span-6 order-4 min-h-[260px]">
        <CommunicationLog />
      </div>
      <div className="xl:col-span-6 order-5 min-h-[260px]">
        <AIDecisionPanel />
      </div>
    </div>
  )
}

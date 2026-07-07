import Navbar from '../components/Navbar'
import ToastContainer from '../components/ToastContainer'
import FloatingControls from '../components/FloatingControls'

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col gap-4 p-3 sm:p-4 pb-24">
      <Navbar />
      <main className="flex-1">{children}</main>
      <FloatingControls />
      <ToastContainer />
    </div>
  )
}

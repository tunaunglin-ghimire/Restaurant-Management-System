import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top Navbar */}
      <Navbar />

      {/* Sidebar + Content */}
      <div className="flex">

        <Sidebar />

        <main className="min-w-0 flex-1 p-6">
                   <Outlet />
        </main>

      </div>

    </div>
  )
}

export default DashboardLayout
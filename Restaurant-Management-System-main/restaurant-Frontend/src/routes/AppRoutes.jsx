import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Dashboard from '../features/dashboard/pages/Dashboard'
import Employees from '../features/employees/pages/Employees'


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/employees" element={<Employees />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRoutes
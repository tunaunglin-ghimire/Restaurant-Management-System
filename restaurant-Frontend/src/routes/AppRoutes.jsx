import {
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Login from '../features/auth/pages/Login'
import ProtectedRoute from '../features/auth/components/ProtectedRoute'
import RoleRedirect from '../features/auth/components/RoleRedirect'
import WaiterLayout from '../features/waiter/components/WaiterLayout'
import DashboardLayout from '../components/layout/DashboardLayout'

/*
|--------------------------------------------------------------------------
| Admin
|--------------------------------------------------------------------------
*/


import Dashboard from '../features/dashboard/pages/Dashboard'
import Employees from '../features/employees/pages/Employees'
import Menu from '../features/menu/pages/Menu'
import Table from '../features/tables/pages/Table'
import Order from '../features/orders/pages/Order'



/*
|--------------------------------------------------------------------------
| Waiter
|--------------------------------------------------------------------------
*/

import CreateOrder from '../features/orders/pages/CreateOrder'
import OrderConfirmation from '../features/orders/pages/OrderConfirmation'
import WaiterOrder from '../features/orders/pages/WaiterOrder'

/*
|--------------------------------------------------------------------------
| Kitchen
|--------------------------------------------------------------------------
*/

import Kitchen from '../features/kitchen/pages/Kitchen'
import WaiterCreateOrder from '../features/orders/pages/WaiterCreateOrder'
import WaiterOrderConfirmation from '../features/orders/pages/WaiterOrderConfirmation'
import WaiterTable from '../features/tables/pages/WaiterTable'
import WaiterMenu from '../features/menu/pages/WaiterMenu'
import Reports from '../features/reports/pages/Reports'


/*
|--------------------------------------------------------------------------
| Unauthorized
|--------------------------------------------------------------------------
*/

function Unauthorized() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">

        <h1 className="text-6xl font-bold text-gray-900">
          403
        </h1>

        <p className="mt-3 text-gray-500">
          You are not authorized to access this page.
        </p>

      </div>
    </div>
  )
}


/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

function AppRoutes() {

  return (
    <Routes>

      {/* ============================================================
          PUBLIC
      ============================================================ */}

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/unauthorized"
        element={<Unauthorized />}
      />


      {/* ============================================================
          AUTHENTICATED
      ============================================================ */}

      <Route element={<ProtectedRoute />}>


        {/* ==========================================================
            ADMIN
        ========================================================== */}

        <Route
          element={
            <ProtectedRoute
              roles={['ADMIN']}
            />
          }
        >

          <Route element={<DashboardLayout />}>

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/menu"
              element={<Menu />}
            />

            <Route
              path="/tables"
              element={<Table />}
            />

            <Route
              path="/orders"
              element={<Order />}
            />
            <Route
            path="/orders/new"
            element={<CreateOrder />}
          />
            <Route
            path="/orders/confirmation"
            element={<OrderConfirmation />}
          />

            <Route
              path="/employees"
              element={<Employees />}
            />



            <Route
              path="/reports"
              element={<Reports />}
            />

          </Route>

        </Route>


      {/* ==========================================================
          WAITER
      ========================================================== */}

      <Route
        element={
          <ProtectedRoute
            roles={['WAITER']}
          />
        }
      >

        <Route element={<WaiterLayout />}>

          <Route
            path="/waiter/orders"
            element={<WaiterOrder />}
          />

          <Route
            path="/waiter/orders/new"
            element={<WaiterCreateOrder />}
          />

          <Route
            path="/waiter/orders/confirmation"
            element={<WaiterOrderConfirmation />}
          />

          <Route
            path="/waiter/menu"
            element={<WaiterMenu />}
          />

          <Route
            path="/waiter/tables"
            element={<WaiterTable />}
          />

        </Route>

      </Route>

        {/* ==========================================================
            KITCHEN
        ========================================================== */}

        <Route
          element={
            <ProtectedRoute
              roles={['KITCHEN']}
            />
          }
        >

          <Route
            path="/kitchen"
            element={<Kitchen />}
          />

        </Route>

      </Route>


      {/* ============================================================
          ROOT
      ============================================================ */}

      <Route
        path="/"
        element={<RoleRedirect />}
      />


      {/* ============================================================
          UNKNOWN
      ============================================================ */}

      <Route
        path="*"
        element={
          <Navigate
            to="/unauthorized"
            replace
          />
        }
      />

    </Routes>
  )
}

export default AppRoutes
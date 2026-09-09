import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  Armchair,
  CheckCircle2,
  ChefHat,
  Clock3,
  DollarSign,
  Menu as MenuIcon,
  ShoppingCart,
  Users,
  UtensilsCrossed,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import {
  getDashboardEmployees,
  getDashboardMenuItems,
  getDashboardOrders,
  getDashboardTables,
} from '../dashboardApi'

const STATUS_STYLES = {
  PENDING: 'bg-yellow-50 text-yellow-700',
  PREPARING: 'bg-blue-50 text-blue-700',
  READY: 'bg-purple-50 text-purple-700',
  COMPLETED: 'bg-green-50 text-green-700',
  CANCELLED: 'bg-red-50 text-red-700',
}

function normalizeStatus(status) {
  return String(status ?? '').trim().toUpperCase()
}

function getOrderDate(order) {
  return order.createdAt ?? order.orderDate ?? order.createdDate ?? order.date
}

function isToday(value) {
  if (!value) return false

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return false

  const now = new Date()
  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  )
}

function getOrderTotal(order) {
  return Number(
    order.total ?? order.totalAmount ?? order.amount ?? order.grandTotal ?? 0
  ) || 0
}

function getItemName(item) {
  return (
    item.menuItemName ??
    item.menuItem?.name ??
    item.itemName ??
    item.name ??
    'Menu item'
  )
}

function getItemQuantity(item) {
  return Number(item.quantity ?? 1) || 1
}

function formatMMK(value) {
  return `${Number(value || 0).toLocaleString()} MMK`
}

function StatCard({ title, value, subtitle, icon: Icon, iconClass }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">{value}</h3>
        </div>

        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}>
          <Icon size={22} />
        </div>
      </div>

      {subtitle && (
        <p className="mt-3 text-xs text-gray-400">{subtitle}</p>
      )}
    </div>
  )
}

function StatusBadge({ status }) {
  const normalized = normalizeStatus(status)
  const label = normalized
    ? normalized.charAt(0) + normalized.slice(1).toLowerCase()
    : 'Unknown'

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        STATUS_STYLES[normalized] ?? 'bg-gray-100 text-gray-600'
      }`}
    >
      {label}
    </span>
  )
}

function Dashboard() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [tables, setTables] = useState([])
  const [employees, setEmployees] = useState([])
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true

    const loadDashboard = async () => {
      try {
        setLoading(true)
        setError(null)

        const [ordersData, tablesData, employeesData, menuData] = await Promise.all([
          getDashboardOrders(),
          getDashboardTables(),
          getDashboardEmployees(),
          getDashboardMenuItems(),
        ])

        if (!mounted) return

        setOrders(ordersData)
        setTables(tablesData)
        setEmployees(employeesData)
        setMenuItems(menuData)
      } catch (err) {
        console.error('Failed to load dashboard:', err)

        if (mounted) {
          setError(
            err.response?.data?.message ||
            err.message ||
            'Failed to load dashboard.'
          )
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadDashboard()

    return () => {
      mounted = false
    }
  }, [])

  const todayOrders = useMemo(() => {
    const datedOrders = orders.filter((order) => getOrderDate(order))

    // If the API does not expose an order date, fall back to the returned orders
    // so the dashboard still shows useful live data.
    if (datedOrders.length === 0) return orders

    return datedOrders.filter((order) => isToday(getOrderDate(order)))
  }, [orders])

  const stats = useMemo(() => {
    const pending = todayOrders.filter(
      (order) => normalizeStatus(order.status) === 'PENDING'
    ).length

    const preparing = todayOrders.filter(
      (order) => normalizeStatus(order.status) === 'PREPARING'
    ).length

    const completed = todayOrders.filter(
      (order) => normalizeStatus(order.status) === 'COMPLETED'
    ).length

    const cancelled = todayOrders.filter(
      (order) => normalizeStatus(order.status) === 'CANCELLED'
    ).length

    const sales = todayOrders
      .filter((order) => normalizeStatus(order.status) !== 'CANCELLED')
      .reduce((sum, order) => sum + getOrderTotal(order), 0)

    const occupied = tables.filter(
      (table) => normalizeStatus(table.status) === 'OCCUPIED'
    ).length

    const available = tables.filter(
      (table) => normalizeStatus(table.status) === 'AVAILABLE'
    ).length

    const activeStaff = employees.filter(
      (employee) => employee.enabled === true
    ).length

    const availableMenu = menuItems.filter(
      (item) => item.available === true
    ).length

    return {
      sales,
      orders: todayOrders.length,
      pending,
      preparing,
      completed,
      cancelled,
      occupied,
      available,
      activeStaff,
      availableMenu,
    }
  }, [todayOrders, tables, employees, menuItems])

  const recentOrders = useMemo(() => {
    return [...todayOrders]
      .sort((a, b) => {
        const aTime = new Date(getOrderDate(a) ?? 0).getTime()
        const bTime = new Date(getOrderDate(b) ?? 0).getTime()
        return bTime - aTime
      })
      .slice(0, 6)
  }, [todayOrders])

  const popularItems = useMemo(() => {
    const counts = new Map()

    todayOrders.forEach((order) => {
      const items = Array.isArray(order.items) ? order.items : []

      items.forEach((item) => {
        const name = getItemName(item)
        const quantity = getItemQuantity(item)
        counts.set(name, (counts.get(name) ?? 0) + quantity)
      })
    })

    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
  }, [todayOrders])

  const hourlySales = useMemo(() => {
    const buckets = Array.from({ length: 8 }, (_, index) => ({
      hour: index + 10,
      value: 0,
    }))

    todayOrders.forEach((order) => {
      const date = new Date(getOrderDate(order))
      if (Number.isNaN(date.getTime())) return

      const hour = date.getHours()
      const bucket = buckets.find((item) => item.hour === hour)
      if (bucket && normalizeStatus(order.status) !== 'CANCELLED') {
        bucket.value += getOrderTotal(order)
      }
    })

    return buckets
  }, [todayOrders])

  const maxHourlySales = Math.max(...hourlySales.map((item) => item.value), 1)

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">Loading dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 text-red-600" size={20} />
          <div>
            <p className="font-medium text-red-700">Failed to load dashboard</p>
            <p className="mt-1 text-sm text-red-600">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Today's restaurant overview and live activity.
          </p>
        </div>

        <div className="text-sm text-gray-400">
          {new Date().toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          })}
        </div>
      </div>

      {/* Operational statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Today's Sales"
          value={formatMMK(stats.sales)}
          subtitle="Sales excluding cancelled orders"
          icon={DollarSign}
          iconClass="bg-green-100 text-green-600"
        />

        <StatCard
          title="Orders Today"
          value={stats.orders}
          subtitle={`${stats.completed} completed · ${stats.pending} pending`}
          icon={ShoppingCart}
          iconClass="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Tables Occupied"
          value={`${stats.occupied} / ${tables.length}`}
          subtitle={`${stats.available} tables available`}
          icon={Armchair}
          iconClass="bg-orange-100 text-orange-600"
        />

        <StatCard
          title="Pending Orders"
          value={stats.pending + stats.preparing}
          subtitle={`${stats.pending} pending · ${stats.preparing} preparing`}
          icon={Clock3}
          iconClass="bg-yellow-100 text-yellow-600"
        />
      </div>

      {/* Live activity */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Today's Sales</h2>
              <p className="mt-1 text-sm text-gray-500">Hourly sales activity</p>
            </div>

            <div className="rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-700">
              {formatMMK(stats.sales)}
            </div>
          </div>

          <div className="mt-8 flex h-56 items-end gap-3">
            {hourlySales.map((item) => {
              const height = item.value === 0 ? 4 : Math.max((item.value / maxHourlySales) * 100, 8)

              return (
                <div key={item.hour} className="group flex h-full flex-1 flex-col justify-end">
                  <div className="relative flex flex-1 items-end justify-center">
                    <div className="absolute bottom-full mb-2 hidden rounded-md bg-gray-900 px-2 py-1 text-xs text-white group-hover:block">
                      {formatMMK(item.value)}
                    </div>
                    <div
                      style={{ height: `${height}%` }}
                      className="w-full max-w-10 rounded-t-md bg-blue-500 transition-all group-hover:bg-blue-600"
                    />
                  </div>
                  <span className="mt-2 text-center text-xs text-gray-400">
                    {item.hour}:00
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Order Activity</h2>
              <p className="mt-1 text-sm text-gray-500">Live order status</p>
            </div>
            <ChefHat className="text-blue-600" size={22} />
          </div>

          <div className="space-y-4">
            {[
              ['Pending', stats.pending, 'bg-yellow-500'],
              ['Preparing', stats.preparing, 'bg-blue-500'],
              ['Completed', stats.completed, 'bg-green-500'],
              ['Cancelled', stats.cancelled, 'bg-red-500'],
            ].map(([label, value, dot]) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                  <span className="text-sm text-gray-600">{label}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">{value}</span>
              </div>
            ))}
          </div>

          <button
            onClick={() => navigate('/orders')}
            className="mt-6 flex w-full items-center justify-center gap-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
          >
            Manage Orders
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Recent orders + tables */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
              <p className="mt-1 text-sm text-gray-500">Latest orders from today</p>
            </div>
            <button
              onClick={() => navigate('/orders')}
              className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View All
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-6 py-3 font-medium">Order</th>
                  <th className="px-6 py-3 font-medium">Table</th>
                  <th className="px-6 py-3 font-medium">Items</th>
                  <th className="px-6 py-3 font-medium">Amount</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center text-sm text-gray-400">
                      No orders today.
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => {
                    const itemCount = Array.isArray(order.items)
                      ? order.items.reduce((sum, item) => sum + getItemQuantity(item), 0)
                      : 0

                    return (
                      <tr key={order.id} className="transition hover:bg-gray-50">
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                          #{order.id}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {order.tableNumber ?? order.table?.number ?? order.tableId ?? '—'}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                          {itemCount} items
                        </td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                          {formatMMK(getOrderTotal(order))}
                        </td>
                        <td className="whitespace-nowrap px-6 py-4">
                          <StatusBadge status={order.status} />
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Table Status</h2>
              <p className="mt-1 text-sm text-gray-500">Current seating availability</p>
            </div>
            <button
              onClick={() => navigate('/tables')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Manage
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-2">
            {tables.slice(0, 8).map((table) => {
              const status = normalizeStatus(table.status)
              const isOccupied = status === 'OCCUPIED'
              const isReserved = status === 'RESERVED'

              return (
                <div
                  key={table.id}
                  className={`rounded-xl border p-3 text-center ${
                    isOccupied
                      ? 'border-red-200 bg-red-50'
                      : isReserved
                        ? 'border-yellow-200 bg-yellow-50'
                        : 'border-green-200 bg-green-50'
                  }`}
                >
                  <Armchair
                    size={18}
                    className={`mx-auto mb-2 ${
                      isOccupied
                        ? 'text-red-600'
                        : isReserved
                          ? 'text-yellow-600'
                          : 'text-green-600'
                    }`}
                  />
                  <p className="text-sm font-semibold text-gray-900">
                    Table {table.number ?? table.tableNumber ?? table.id}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    {status || 'AVAILABLE'}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Quick overview */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Popular Today</h2>
              <p className="mt-1 text-sm text-gray-500">Most ordered dishes today</p>
            </div>
            <UtensilsCrossed className="text-blue-600" size={22} />
          </div>

          {popularItems.length === 0 ? (
            <p className="py-6 text-center text-sm text-gray-400">No item sales yet today.</p>
          ) : (
            <div className="space-y-4">
              {popularItems.map(([name, quantity], index) => (
                <div key={name} className="flex items-center gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-600">
                    {index + 1}
                  </div>
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold text-gray-800">
                    {name}
                  </p>
                  <p className="text-sm font-semibold text-gray-900">{quantity} sold</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-gray-900">Restaurant Overview</h2>
            <p className="mt-1 text-sm text-gray-500">Current resources and availability</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/employees')}
              className="rounded-xl border border-gray-200 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
            >
              <Users className="text-blue-600" size={20} />
              <p className="mt-3 text-2xl font-bold text-gray-900">{stats.activeStaff}</p>
              <p className="text-sm text-gray-500">Active staff</p>
            </button>

            <button
              onClick={() => navigate('/menu')}
              className="rounded-xl border border-gray-200 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
            >
              <MenuIcon className="text-blue-600" size={20} />
              <p className="mt-3 text-2xl font-bold text-gray-900">{stats.availableMenu}</p>
              <p className="text-sm text-gray-500">Available menu items</p>
            </button>

            <button
              onClick={() => navigate('/orders')}
              className="rounded-xl border border-gray-200 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
            >
              <CheckCircle2 className="text-green-600" size={20} />
              <p className="mt-3 text-2xl font-bold text-gray-900">{stats.completed}</p>
              <p className="text-sm text-gray-500">Completed today</p>
            </button>

            <button
              onClick={() => navigate('/tables')}
              className="rounded-xl border border-gray-200 p-4 text-left transition hover:border-blue-200 hover:bg-blue-50"
            >
              <Armchair className="text-orange-600" size={20} />
              <p className="mt-3 text-2xl font-bold text-gray-900">{stats.available}</p>
              <p className="text-sm text-gray-500">Available tables</p>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-5 py-4 text-sm text-blue-700">
        <AlertCircle size={18} />
        <span>
          Dashboard data is loaded from your live orders, tables, employees and menu APIs.
        </span>
      </div>
    </div>
  )
}

export default Dashboard

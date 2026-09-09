import { useMemo, useState,useCallback } from 'react'
import { Plus } from 'lucide-react'

import DashboardLayout from '../../../components/layout/DashboardLayout'

import useOrder from '../hooks/useOrder'
import OrderStats from '../components/OrderStats'
import OrderFilters from '../components/OrderFilters'
import OrderTable from '../components/OrderTable'
import { useNavigate } from 'react-router-dom'
import OrderDetailModal from '../components/OrderDetailsModel'
import { useOrderWebSocket } from '../hooks/useOrderWebSockect'

function Orders() {
    const {
        orders,
        loading,
        error,
        changeOrderStatus,
        addOrUpdateOrder
    } = useOrder()
    const [selectedOrder, setSelectedOrder] = useState(null)
    const [search, setSearch] = useState('')
    const [status, setStatus] = useState('All')

    const navigate = useNavigate()
    const handleOrderReceived = useCallback(
    (order) => {

        console.log(
            'Waiter received:',
            order
        )

        addOrUpdateOrder(order)

    },
    [addOrUpdateOrder]
)

   useOrderWebSocket(handleOrderReceived)

    const filteredOrders = useMemo(() => {

        return orders.filter(order => {

            const searchText =
                search.toLowerCase()

            const matchesSearch =
                order.orderNumber
                    ?.toLowerCase()
                    .includes(searchText) ||

                order.customer
                    ?.toLowerCase()
                    .includes(searchText)

            const matchesStatus =
                status === 'All' ||
                order.status === status

            return (
                matchesSearch &&
                matchesStatus
            )
        })

    }, [orders, search, status])

  const handleClear = () => {
    setSearch('')
    setStatus('All')
  }

const handleViewOrder = (order) => {
    setSelectedOrder(order)
}

  const handleNewOrder = () => {
      navigate('/orders/new')
  }


  return (
    <>

      {/* Page Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Orders
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage and track all restaurant orders.
          </p>
        </div>

        <button
          onClick={handleNewOrder}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <Plus size={18} />
          New Order
        </button>

      </div>

      {/* Statistics */}
      <OrderStats orders={orders} />

      {/* Orders */}
      <div className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {/* Filters */}
        <OrderFilters
          search={search}
          setSearch={setSearch}
          status={status}
          setStatus={setStatus}
          onClear={handleClear}
          onNewOrder={handleNewOrder}
        />

        {/* Results */}
        <OrderTable
          orders={filteredOrders}
          onViewOrder={handleViewOrder}
        />

        {/* Footer */}
        <div className="flex flex-col gap-3 border-t border-gray-100 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-gray-500">
            Showing{' '}
            <span className="font-medium text-gray-700">
              {filteredOrders.length}
            </span>{' '}
            of{' '}
            <span className="font-medium text-gray-700">
              {orders.length}
            </span>{' '}
            orders
          </p>

          <div className="flex items-center gap-2">

            <button
              disabled
              className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-400 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <button className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white">
              1
            </button>

            <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
              2
            </button>

            <button className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
              Next
            </button>

          </div>

        </div>

      </div>
      {selectedOrder && (
    <OrderDetailModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
    />
)}

    </>
  )
}

export default Orders
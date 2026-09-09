import { Eye, ChevronRight } from 'lucide-react'
import OrderStatusBadge from './OrderStatusBadge'

function OrderCard({ order, onViewOrder }) {
  // Prevent crash if order hasn't been provided yet
  if (!order) {
    return null
  }

  const itemCount = Array.isArray(order.items)
    ? order.items.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0
      )
    : 0

  const total = Number(
    order.total ?? order.totalAmount ?? 0
  )

  const orderNumber =
    order.id ?? order.order_number ?? 'Unknown Order'

  const customer =
    order.customer  ?? 'Customer'

  const table =
    order.table ?? order.tableName ?? 'N/A'

  const date =
    order.date ?? order.orderDate ?? 'Today'

  const status =
    order.status ?? order.orderStatus ?? 'PENDING'

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-bold text-gray-900">
            {orderNumber}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {date}
          </p>
        </div>

        <OrderStatusBadge status={status} />
      </div>

      {/* Customer + Table */}
      <div className="mt-4 grid grid-cols-2 gap-3">

        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-xs text-gray-400">
            Customer
          </p>

          <p className="mt-1 truncate text-sm font-semibold text-gray-800">
            {customer}
          </p>
        </div>

        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-xs text-gray-400">
            Table
          </p>

          <p className="mt-1 text-sm font-semibold text-gray-800">
            {table}
          </p>
        </div>

      </div>

      {/* Order Summary */}
      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4">

        <div>
          <p className="text-xs text-gray-400">
            Items
          </p>

          <p className="mt-1 text-sm font-semibold text-gray-700">
            {itemCount}{' '}
            {itemCount === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs text-gray-400">
            Total
          </p>

          <p className="mt-1 text-lg font-bold text-gray-900">
            ${total.toFixed(2)}
          </p>
        </div>

      </div>

      {/* View Order */}
      <button
        onClick={() => onViewOrder(order)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-3 text-sm font-semibold text-white transition active:scale-[0.98] hover:bg-gray-800"
      >
        <Eye size={17} />

        View Order

        <ChevronRight size={17} />
      </button>

    </div>
  )
}

export default OrderCard
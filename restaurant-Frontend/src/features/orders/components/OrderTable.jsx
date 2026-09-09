import {
  MoreHorizontal,
  Eye,
} from 'lucide-react'

import OrderStatusBadge from './OrderStatusBadge'

function OrderTable({ orders, onViewOrder }) {
  return (
    <div className="overflow-x-auto">

      <table className="w-full min-w-[850px] text-left">

        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-6 py-3.5 font-semibold">
              Order
            </th>

            <th className="px-6 py-3.5 font-semibold">
              Customer
            </th>

            <th className="px-6 py-3.5 font-semibold">
              Table
            </th>

            <th className="px-6 py-3.5 font-semibold">
              Items
            </th>

            <th className="px-6 py-3.5 font-semibold">
              Total
            </th>

            <th className="px-6 py-3.5 font-semibold">
              Status
            </th>

            <th className="px-6 py-3.5 text-right font-semibold">
              Action
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">

          {orders.length > 0 ? (
            orders.map((order) => (
              <tr
                key={order.id}
                className="transition hover:bg-gray-50"
              >
                {/* Order */}
                <td className="whitespace-nowrap px-6 py-4">
                  <p className="text-sm font-semibold text-gray-900">
                    {order.id}
                  </p>

                  <p className="mt-0.5 text-xs text-gray-400">
                    {order.date}
                  </p>
                </td>

                {/* Customer */}
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-600">
                      {order.customer.charAt(0)}
                    </div>

                    <span className="text-sm font-medium text-gray-700">
                      {order.customer}
                    </span>

                  </div>
                </td>

                {/* Table */}
                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                  {order.table}
                </td>

                {/* Items */}
                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                  {Array.isArray(order.items)
                      ? order.items.reduce(
                          (sum, item) => sum + Number(item.quantity || 0),
                          0
                        )
                      : 0}{' '}
                  items
                </td>

                {/* Total */}
                <td className="whitespace-nowrap px-6 py-4 text-sm font-semibold text-gray-900">
                  ${order.total.toFixed(2)}
                </td>

                {/* Status */}
                <td className="whitespace-nowrap px-6 py-4">
                  <OrderStatusBadge status={order.status} />
                </td>

                {/* Action */}
                <td className="whitespace-nowrap px-6 py-4 text-right">

                  <div className="flex justify-end gap-1">

                    <button
                      onClick={() => onViewOrder(order)}
                      title="View order"
                      className="rounded-lg p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Eye size={18} />
                    </button>

                    <button
                      title="More actions"
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
                    >
                      <MoreHorizontal size={18} />
                    </button>

                  </div>

                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="7"
                className="px-6 py-16 text-center"
              >
                <div className="text-gray-400">
                  <p className="text-sm font-medium">
                    No orders found
                  </p>

                  <p className="mt-1 text-xs">
                    Try changing your search or filters.
                  </p>
                </div>
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  )
}

export default OrderTable
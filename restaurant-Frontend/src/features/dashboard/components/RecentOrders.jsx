import { ArrowRight } from 'lucide-react'


function StatusBadge({ status }) {
  const styles = {
    Completed: 'bg-green-50 text-green-600',
    Preparing: 'bg-blue-50 text-blue-600',
    Pending: 'bg-yellow-50 text-yellow-600',
    Cancelled: 'bg-red-50 text-red-600',
  }

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      {status}
    </span>
  )
}

function RecentOrders({ orders}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Orders
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Latest restaurant orders
          </p>
        </div>

        <button className="flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700">
          View All
          <ArrowRight size={16} />
        </button>

      </div>

      {/* Table */}
      <div className="overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3 font-medium">
                Order
              </th>

              <th className="px-6 py-3 font-medium">
                Customer
              </th>

              <th className="px-6 py-3 font-medium">
                Items
              </th>

              <th className="px-6 py-3 font-medium">
                Amount
              </th>

              <th className="px-6 py-3 font-medium">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {orders.map((order) => (
              <tr
                key={order.id}
                className="transition hover:bg-gray-50"
              >
                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-gray-900">
                  {order.id}
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-sm text-gray-600">
                  {order.customer}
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

                <td className="whitespace-nowrap px-6 py-4">
                  <StatusBadge status={order.status} />
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default RecentOrders
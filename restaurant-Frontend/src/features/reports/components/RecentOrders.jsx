function RecentOrders({ orders }) {

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">

      <div className="border-b border-gray-100 p-6">

        <h2 className="text-lg font-semibold text-gray-900">
          Recent Orders
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Latest restaurant orders
        </p>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full min-w-[700px] text-left">

          <thead className="bg-gray-50 text-xs uppercase text-gray-500">

            <tr>

              <th className="px-6 py-3">
                Order
              </th>

              <th className="px-6 py-3">
                Customer
              </th>

              <th className="px-6 py-3">
                Total
              </th>

              <th className="px-6 py-3">
                Status
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-gray-100">

            {orders.map((order) => (

              <tr key={order.id}>

                <td className="px-6 py-4 font-medium text-gray-900">
                  {order.orderNumber}
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {order.customerName}
                </td>

                <td className="px-6 py-4 font-medium text-gray-900">
                  {order.total.toLocaleString()} MMK
                </td>

                <td className="px-6 py-4">

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      order.status === 'COMPLETED'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {order.status}
                  </span>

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
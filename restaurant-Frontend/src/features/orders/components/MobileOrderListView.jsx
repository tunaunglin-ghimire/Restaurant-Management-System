import OrderCard from './OrderCard'

function MobileOrderList({ orders, onViewOrder }) {

  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center">
        <p className="text-sm font-semibold text-gray-600">
          No orders found
        </p>

        <p className="mt-1 text-xs text-gray-400">
          Try changing your search or filters.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <OrderCard
          key={order.id}
          order={order}
          onViewOrder={onViewOrder}
        />
      ))}
    </div>
  )
}

export default MobileOrderList
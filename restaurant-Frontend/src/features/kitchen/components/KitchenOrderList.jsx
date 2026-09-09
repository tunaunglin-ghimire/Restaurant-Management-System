import KitchenOrderCard
  from './KitchenOrderCard'


function KitchenOrderList({
  orders,
  onChangeStatus,
  updatingOrderId,
}) {

  if (orders.length === 0) {

    return (
      <div className="rounded-2xl bg-white p-10 text-center">

        <p className="text-lg font-semibold text-gray-700">
          No orders
        </p>

        <p className="mt-1 text-sm text-gray-400">
          There are currently no kitchen orders.
        </p>

      </div>
    )
  }


  return (
    <div className="space-y-4">

      {orders.map((order) => (

        <KitchenOrderCard
          key={order.id}
          order={order}
          updating={
            updatingOrderId === order.id
          }
          onChangeStatus={(status) =>
            onChangeStatus(
              order.id,
              status
            )
          }
        />

      ))}

    </div>
  )
}


export default KitchenOrderList
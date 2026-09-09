import KitchenStatusButton
  from './KitchenStatusButton'


function getStatusStyle(status) {

  switch (status) {

    case 'PENDING':
      return 'bg-yellow-100 text-yellow-700'

    case 'PREPARING':
      return 'bg-blue-100 text-blue-700'

    case 'READY':
      return 'bg-green-100 text-green-700'

    case 'COMPLETED':
      return 'bg-gray-100 text-gray-700'

    case 'CANCELLED':
      return 'bg-red-100 text-red-700'

    default:
      return 'bg-gray-100 text-gray-700'
  }
}


function KitchenOrderCard({
  order,
  onChangeStatus,
  updating,
}) {

  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">

      {/* Header */}

      <div className="flex items-start justify-between">

        <div>

          <p className="text-xs font-medium text-gray-400">
            ORDER
          </p>

          <h2 className="mt-1 text-xl font-bold text-gray-900">
            #{order.id}
          </h2>

        </div>


        <span
          className={`
            rounded-full
            px-3
            py-1
            text-xs
            font-semibold
            ${getStatusStyle(order.status)}
          `}
        >
          {order.status}
        </span>

      </div>


      {/* Table */}

      <div className="mt-4 rounded-xl bg-gray-50 p-3">

        <p className="text-xs text-gray-400">
          TABLE
        </p>

        <p className="mt-1 font-semibold text-gray-900">
          {order.table}
          {console.log(order)}
        </p>

      </div>


      {/* Items */}

      <div className="mt-5">

        <h3 className="text-sm font-semibold text-gray-900">
          Order Items
        </h3>


        <div className="mt-3 space-y-3">

          {order.items?.map((item) => (

            <div
              key={item.menuItemId}
              className="flex items-center justify-between"
            >

              <div className="flex-1">

                <p className="text-sm font-medium text-gray-800">
                  {item.name}
                </p>

              </div>


              <div className="ml-4 rounded-lg bg-gray-100 px-3 py-1">

                <span className="text-sm font-bold text-gray-700">
                  × {item.quantity}
                </span>

              </div>

            </div>

          ))}

        </div>

      </div>


      {/* Action */}

      <div className="mt-5">

        <KitchenStatusButton
          status={order.status}
          loading={updating}
          onChangeStatus={onChangeStatus}
        />

      </div>

    </div>
  )
}


export default KitchenOrderCard
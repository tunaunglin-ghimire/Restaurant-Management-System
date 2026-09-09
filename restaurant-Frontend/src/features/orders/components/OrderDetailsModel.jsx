import {
  X,
  ShoppingBag,
  UserRound,
  Armchair,
  CreditCard,
  FileText,
  CalendarDays,
  Receipt,
} from 'lucide-react'

function OrderDetailModal({ order, onClose }) {
  if (!order) return null

  const items = Array.isArray(order.items)
    ? order.items
    : Array.isArray(order.orderItems)
      ? order.orderItems
      : []

  const itemCount = items.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  )

  const subtotal = Number(order.subtotal || 0)
  const discount = Number(order.discount || 0)
  const tax = Number(order.tax || 0)
  const total = Number(
    order.totalAmount ?? order.total ?? 0
  )

  const getItemName = (item) =>
    item.name ||
    item.menuItem?.itemName ||
    item.menuItem?.name ||
    'Unknown Item'

  const getItemPrice = (item) =>
    Number(
      item.price ??
        item.unitPrice ??
        item.menuItem?.price ??
        0
    )

  const getItemSubtotal = (item) =>
    Number(
      item.subtotal ??
        getItemPrice(item) * Number(item.quantity || 0)
    )

  const getTableName = () => {
    if (typeof order.table === 'string') {
      return order.table
    }

    if (order.table?.tableNumber) {
      return `Table ${order.table.tableNumber}`
    }

    if (order.tableId) {
      return `Table ${order.tableId}`
    }

    return '-'
  }

  const getWaiterName = () => {
    if (typeof order.waiter === 'string') {
      return order.waiter
    }

    return (
      order.waiter?.name ||
      order.name ||
      'Unknown'
    )
  }

  const getCustomerName = () =>
    order.customer || 'Walk-in Customer'

  const getOrderNumber = () =>
    order.orderNumber ||
    order.id ||
    `#${order.id}`

  const getOrderDate = () => {
    if (!order.orderDate && !order.date) {
      return '-'
    }

    const date = new Date(
      order.orderDate || order.date
    )

    if (Number.isNaN(date.getTime())) {
      return order.orderDate || order.date
    }

    return date.toLocaleString()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
      
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
      {console.log(order)}

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <Receipt
                size={20}
                className="text-blue-600"
              />

              <h2 className="text-lg font-bold text-gray-900">
                Order Details
              </h2>
            </div>

            <p className="mt-1 text-sm text-gray-400">
              {getOrderNumber()}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Order information */}
          <div className="grid grid-cols-2 gap-3 border-b border-gray-100 p-6 sm:grid-cols-4">
            {/* Customer */}
            <div className="rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <UserRound size={15} />

                <span className="text-xs">
                  Customer
                </span>
              </div>

              <p className="mt-2 truncate text-sm font-semibold text-gray-800">
                {getCustomerName()}
              </p>
            </div>

            {/* Table */}
            <div className="rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <Armchair size={15} />

                <span className="text-xs">
                  Table
                </span>
              </div>

              <p className="mt-2 text-sm font-semibold text-gray-800">
                {getTableName()}
              </p>
            </div>

            {/* Waiter */}
            <div className="rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <UserRound size={15} />

                <span className="text-xs">
                  Waiter
                </span>
              </div>

              <p className="mt-2 truncate text-sm font-semibold text-gray-800">
                {getWaiterName()}
              </p>
            </div>

            {/* Date */}
            <div className="rounded-xl bg-gray-50 p-4">
              <div className="flex items-center gap-2 text-gray-400">
                <CalendarDays size={15} />

                <span className="text-xs">
                  Date
                </span>
              </div>

              <p className="mt-2 text-xs font-semibold text-gray-800">
                {getOrderDate()}
              </p>
            </div>
          </div>

          {/* Status + payment */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-6 py-4">
            <div>
              <p className="text-xs text-gray-400">
                Status
              </p>

              <span className="mt-1 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                {order.orderStatus ||
                  order.status ||
                  'Pending'}
              </span>
            </div>

            <div className="text-right">
              <p className="flex items-center justify-end gap-1 text-xs text-gray-400">
                <CreditCard size={13} />
                Payment
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {order.paymentMethod || 'Cash'}
              </p>
            </div>
          </div>

          {/* Items */}
          <div className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                  <ShoppingBag
                    size={17}
                    className="text-gray-400"
                  />

                  Order Items
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  {itemCount} items
                </p>
              </div>
            </div>

            {items.length === 0 ? (
              <div className="rounded-xl border border-dashed border-gray-200 py-10 text-center">
                <p className="text-sm text-gray-400">
                  No items found
                </p>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-gray-200">
                {/* Table header */}
                <div className="grid grid-cols-[1fr_80px_100px_100px] gap-3 bg-gray-50 px-4 py-3 text-xs font-semibold uppercase text-gray-400">
                  <span>Item</span>
                  <span className="text-center">
                    Qty
                  </span>
                  <span className="text-right">
                    Price
                  </span>
                  <span className="text-right">
                    Total
                  </span>
                </div>

                {/* Items */}
                <div className="divide-y divide-gray-100">
                  {items.map((item, index) => {
                    const price = getItemPrice(item)
                    const quantity = Number(
                      item.quantity || 0
                    )
                    const itemSubtotal =
                      getItemSubtotal(item)

                    return (
                      <div
                        key={
                          item.id ||
                          item.orderItemId ||
                          index
                        }
                        className="grid grid-cols-[1fr_80px_100px_100px] items-center gap-3 px-4 py-4"
                      >
                        {/* Item */}
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-lg">
{item.imageUrl ? ( <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /> ) : ( <div className="flex h-full items-center justify-center text-6xl text-gray-300"> 🍽️ </div> )}
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-gray-800">
                              {getItemName(item)}
                            </p>

                            {item.specialInstructions && (
                              <p className="mt-0.5 truncate text-xs text-gray-400">
                                {item.specialInstructions}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Quantity */}
                        <span className="text-center text-sm text-gray-600">
                          {quantity}
                        </span>

                        {/* Price */}
                        <span className="text-right text-sm text-gray-600">
                          $
                          {price.toFixed(2)}
                        </span>

                        {/* Total */}
                        <span className="text-right text-sm font-semibold text-gray-800">
                          $
                          {itemSubtotal.toFixed(2)}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Note */}
          {order.note && (
            <div className="px-6 pb-6">
              <div className="rounded-xl bg-gray-50 p-4">
                <div className="flex items-center gap-2">
                  <FileText
                    size={15}
                    className="text-gray-400"
                  />

                  <span className="text-xs font-semibold text-gray-500">
                    Order Note
                  </span>
                </div>

                <p className="mt-2 text-sm text-gray-700">
                  {order.note}
                </p>
              </div>
            </div>
          )}

          {/* Totals */}
          <div className="border-t border-gray-100 bg-gray-50/50 px-6 py-5">
            <div className="ml-auto max-w-sm space-y-2 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>

                <span>
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>

                  <span>
                    -${discount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Tax</span>

                <span>
                  ${tax.toFixed(2)}
                </span>
              </div>

              <div className="my-3 border-t border-dashed border-gray-200" />

              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">
                  Total
                </span>

                <span className="text-xl font-bold text-blue-600">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-100 bg-white px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailModal
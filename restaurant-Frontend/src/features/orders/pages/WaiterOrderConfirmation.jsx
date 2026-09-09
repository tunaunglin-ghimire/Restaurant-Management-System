import {
  CheckCircle2,
  Printer,
  ArrowLeft,
  ShoppingBag,
  Plus,
  Clock,
} from 'lucide-react'

import {
  useLocation,
  useNavigate,
} from 'react-router-dom'

function WaiterOrderConfirmation() {
  const navigate = useNavigate()
  const location = useLocation()

  const order = location.state?.order

  // ------------------------------------------------------------
  // Order not found
  // ------------------------------------------------------------

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 px-4">
        <div className="flex min-h-screen flex-col items-center justify-center text-center">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <ShoppingBag
              size={30}
              className="text-gray-400"
            />
          </div>

          <h1 className="mt-4 text-xl font-bold text-gray-900">
            Order Not Found
          </h1>

          <p className="mt-2 max-w-xs text-sm text-gray-500">
            The order information is no longer available.
          </p>

          <button
            onClick={() =>
              navigate('/waiter/orders')
            }
            className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft size={17} />
            Back to Orders
          </button>

        </div>
      </div>
    )
  }

  // ------------------------------------------------------------
  // Helpers
  // ------------------------------------------------------------

  const items = Array.isArray(order.items)
    ? order.items
    : []

  const subtotal = Number(
    order.subtotal || 0
  )

  const discount = Number(
    order.discount || 0
  )

  const tax = Number(
    order.tax || 0
  )

  const total = Number(
    order.total || 0
  )

  // ------------------------------------------------------------
  // Status
  // ------------------------------------------------------------

  const status =
    order.status || 'PENDING'

  const getStatusLabel = () => {
    switch (status) {
      case 'PENDING':
        return 'Waiting for Kitchen'

      case 'PREPARING':
        return 'Kitchen is Preparing'

      case 'READY':
        return 'Order Ready'

      case 'COMPLETED':
        return 'Order Completed'

      case 'CANCELLED':
        return 'Order Cancelled'

      default:
        return status
    }
  }

  // ------------------------------------------------------------
  // Render
  // ------------------------------------------------------------

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ========================================================
          HEADER
      ======================================================== */}

      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white">

        <div className="flex h-16 items-center px-4">

          <button
            onClick={() =>
              navigate('/waiter/orders')
            }
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
          >
            <ArrowLeft size={21} />
          </button>

          <h1 className="ml-3 text-lg font-bold text-gray-900">
            Order Confirmation
          </h1>

        </div>

      </header>

      {/* ========================================================
          CONTENT
      ======================================================== */}

      <main className="px-4 pb-8 pt-5">

        {/* ======================================================
            SUCCESS
        ====================================================== */}

        <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center shadow-sm">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100">

            <CheckCircle2
              size={42}
              className="text-green-600"
            />

          </div>

          <h2 className="mt-5 text-xl font-bold text-gray-900">
            Order Created!
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            The order has been successfully sent to the kitchen.
          </p>

          {/* Order Number */}

          <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5">

            <ShoppingBag
              size={17}
              className="text-gray-500"
            />

            <span className="text-sm font-bold text-gray-800">
              {order.id}
            </span>

          </div>

        </div>

        {/* ======================================================
            STATUS
        ====================================================== */}

        <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100">

              <Clock
                size={20}
                className="text-blue-600"
              />

            </div>

            <div>

              <p className="text-xs font-medium text-blue-500">
                Current Status
              </p>

              <p className="mt-0.5 text-sm font-bold text-blue-900">
                {getStatusLabel()}
              </p>

            </div>

          </div>

        </div>

        {/* ======================================================
            ORDER INFORMATION
        ====================================================== */}

        <div className="mt-4 rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-4">

            <h3 className="font-semibold text-gray-900">
              Order Information
            </h3>

          </div>

          <div className="grid grid-cols-2 gap-4 p-4">

            {/* Table */}

            <div>

              <p className="text-xs text-gray-400">
                Table
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {order.table || 'N/A'}
              </p>

            </div>

            {/* Customer */}

            <div>

              <p className="text-xs text-gray-400">
                Customer
              </p>

              <p className="mt-1 truncate text-sm font-semibold text-gray-800">
                {order.customer ||
                  'Walk-in Customer'}
              </p>

            </div>

            {/* Payment */}

            <div>

              <p className="text-xs text-gray-400">
                Payment
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {order.paymentMethod ||
                  'Cash'}
              </p>

            </div>

            {/* Date */}

            <div>

              <p className="text-xs text-gray-400">
                Date
              </p>

              <p className="mt-1 text-sm font-semibold text-gray-800">
                {order.date || 'Today'}
              </p>

            </div>

          </div>

        </div>

        {/* ======================================================
            ITEMS
        ====================================================== */}

        <div className="mt-4 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-4">

            <h3 className="font-semibold text-gray-900">
              Ordered Items
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              {items.reduce(
                (sum, item) =>
                  sum +
                  Number(
                    item.quantity || 0
                  ),
                0
              )}{' '}
              items
            </p>

          </div>

          <div className="divide-y divide-gray-100">

            {items.map((item) => {

              const price =
                Number(item.price || 0)

              const quantity =
                Number(
                  item.quantity || 0
                )

              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-4"
                >

                  {/* Image */}

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-xl">
                    {item.image || '🍽️'}
                  </div>

                  {/* Name */}

                  <div className="min-w-0 flex-1">

                    <p className="truncate text-sm font-semibold text-gray-800">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {quantity} × $
                      {price.toFixed(2)}
                    </p>

                  </div>

                  {/* Total */}

                  <p className="text-sm font-bold text-gray-800">
                    $
                    {(
                      price * quantity
                    ).toFixed(2)}
                  </p>

                </div>
              )
            })}

          </div>

        </div>

        {/* ======================================================
            NOTE
        ====================================================== */}

        {order.note && (
          <div className="mt-4 rounded-xl border border-yellow-100 bg-yellow-50 p-4">

            <p className="text-xs font-semibold text-yellow-700">
              Order Note
            </p>

            <p className="mt-1 text-sm text-yellow-800">
              {order.note}
            </p>

          </div>
        )}

        {/* ======================================================
            TOTAL
        ====================================================== */}

        <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">

          <div className="space-y-3 text-sm">

            {/* Subtotal */}

            <div className="flex justify-between text-gray-500">

              <span>
                Subtotal
              </span>

              <span>
                ${subtotal.toFixed(2)}
              </span>

            </div>

            {/* Discount */}

            {discount > 0 && (
              <div className="flex justify-between text-green-600">

                <span>
                  Discount
                </span>

                <span>
                  -$
                  {discount.toFixed(2)}
                </span>

              </div>
            )}

            {/* Tax */}

            <div className="flex justify-between text-gray-500">

              <span>
                Tax
              </span>

              <span>
                ${tax.toFixed(2)}
              </span>

            </div>

            <div className="border-t border-dashed border-gray-200 pt-3" />

            {/* Total */}

            <div className="flex items-center justify-between">

              <span className="text-base font-bold text-gray-900">
                Total
              </span>

              <span className="text-2xl font-bold text-blue-600">
                ${total.toFixed(2)}
              </span>

            </div>

          </div>

        </div>

        {/* ======================================================
            ACTIONS
        ====================================================== */}

        <div className="mt-5 space-y-3">

          {/* New Order */}

          <button
            onClick={() =>
              navigate('/waiter/orders/new')
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={19} />

            Create New Order
          </button>

          {/* Back to Orders */}

          <button
            onClick={() =>
              navigate('/waiter/orders')
            }
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <ArrowLeft size={17} />

            Back to Orders
          </button>

          {/* Print */}

          <button
            onClick={() =>
              window.print()
            }
            className="flex w-full items-center justify-center gap-2 py-2 text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            <Printer size={16} />

            Print Receipt
          </button>

        </div>

      </main>

    </div>
  )
}

export default WaiterOrderConfirmation
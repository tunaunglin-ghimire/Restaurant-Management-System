import {
  CheckCircle2,
  Printer,
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

import DashboardLayout from '../../../components/layout/DashboardLayout'

function OrderConfirmation() {
  const navigate = useNavigate()
  const location = useLocation()

  const order = location.state?.order

  if (!order) {
    return (
      <>
        <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">

          <p className="text-lg font-semibold text-gray-800">
            Order not found
          </p>

          <button
            onClick={() => navigate('/orders')}
            className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Orders
          </button>

        </div>
      </>
    )
  }

  return (
    <>

      <div className="mx-auto max-w-3xl">

        {/* Success */}
        <div className="rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-gray-900">
            Order Created Successfully
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Your order has been successfully placed.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-gray-50 px-4 py-2">
            <ShoppingBag size={17} className="text-gray-400" />

            <span className="text-sm font-semibold text-gray-700">
              {order.id}
            </span>
          </div>

        </div>

        {/* Receipt */}
        <div className="mt-6 rounded-xl border border-gray-200 bg-white shadow-sm">

          <div className="border-b border-gray-100 p-6">

            <div className="flex justify-between">

              <div>
                <h2 className="font-semibold text-gray-900">
                  Order Details
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  {order.date}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-400">
                  Table
                </p>

                <p className="font-semibold text-gray-800">
                  {order.table}
                </p>
              </div>

            </div>

          </div>

          <div className="divide-y divide-gray-100">

            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-5"
              >

                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-xl">
                    {item.image}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {item.name}
                    </p>

                    <p className="mt-0.5 text-xs text-gray-400">
                      {item.quantity} × $
                      {item.price.toFixed(2)}
                    </p>
                  </div>

                </div>

                <p className="text-sm font-semibold text-gray-800">
                  $
                  {(item.price * item.quantity).toFixed(2)}
                </p>

              </div>
            ))}

          </div>

          {/* Totals */}
          <div className="border-t border-gray-100 p-6">

            <div className="ml-auto max-w-xs space-y-2 text-sm">

              <div className="flex justify-between text-gray-500">
                <span>Subtotal</span>
                <span>
                  ${order.subtotal.toFixed(2)}
                </span>
              </div>

              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>
                    -${order.discount.toFixed(2)}
                  </span>
                </div>
              )}

              <div className="flex justify-between text-gray-500">
                <span>Tax</span>
                <span>
                  ${order.tax.toFixed(2)}
                </span>
              </div>

              <div className="my-3 border-t border-dashed" />

              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">
                  Total
                </span>

                <span className="text-xl font-bold text-blue-600">
                  ${order.total.toFixed(2)}
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            onClick={() => navigate('/orders')}
            className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            <ArrowLeft size={17} />
            Back to Orders
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
          >
            <Printer size={17} />
            Print Receipt
          </button>

        </div>

      </div>

    </>
  )
}

export default OrderConfirmation
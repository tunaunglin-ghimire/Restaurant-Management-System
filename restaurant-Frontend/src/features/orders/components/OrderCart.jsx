import {
  Minus,
  Plus,
  Trash2,
  ShoppingCart,
  UserRound,
  Armchair,
  FileText,
  Tag,
  CreditCard,
} from 'lucide-react'

function OrderCart({
  cart,
  updateQuantity,
  removeItem,
  subtotal,
  tax,
  discount,
  total,
  customer,
  table,
  tables = [],
  note,
  setCustomer,
  setTable,
  setNote,
  setDiscount,
  paymentMethod,
  setPaymentMethod,
  onPlaceOrder
}) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 bg-white shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-gray-100 p-5">
        <div>
          <h2 className="font-semibold text-gray-900">
            Current Order
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            {cart.reduce((sum, item) => sum + item.quantity, 0)} items
          </p>
        </div>

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
          <ShoppingCart size={18} />
        </div>
      </div>

      {/* Customer + Table */}
      <div className="grid grid-cols-2 gap-2 border-b border-gray-100 p-4">

        <div>
          <label className="mb-1 block text-[10px] font-medium text-gray-400">
            Customer
          </label>

          <div className="relative">
            <UserRound
              size={15}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 py-2 pl-8 pr-2 text-xs text-gray-700 outline-none focus:border-blue-500"
            >
              <option value="Walk-in Customer">
                Walk-in Customer
              </option>

              <option value="John Smith">
                John Smith
              </option>

              <option value="Emily Johnson">
                Emily Johnson
              </option>

              <option value="Michael Brown">
                Michael Brown
              </option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-[10px] font-medium text-gray-400">
            Table
          </label>

          <div className="relative">
            <Armchair
              size={15}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <select
              value={table}
              onChange={(e) => setTable(e.target.value)}
              className="w-full appearance-none rounded-lg border border-gray-200 py-2 pl-8 pr-2 text-xs text-gray-700 outline-none focus:border-blue-500"
            >
              <option value="">Select table</option>
              {tables.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name ?? `Table ${item.tableNumber ?? item.id}`}
                  {item.status ? ` — ${item.status}` : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4">

        {cart.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center text-center">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
              <ShoppingCart size={24} />
            </div>

            <p className="mt-3 text-sm font-medium text-gray-600">
              Your order is empty
            </p>

            <p className="mt-1 text-xs text-gray-400">
              Add menu items to get started.
            </p>

          </div>
        ) : (
          <div className="space-y-4">

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3"
              >

            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-xl">
                {typeof item.image === 'string'
                    ? item.image
                    : '🍽️'}
            </div>

                <div className="min-w-0 flex-1">

                  <div className="flex justify-between gap-2">
                    <p className="truncate text-sm font-medium text-gray-800">
                      {item.name}
                    </p>

                    <p className="shrink-0 text-sm font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  <p className="mt-0.5 text-xs text-gray-400">
                    ${item.price.toFixed(2)} each
                  </p>

                  <div className="mt-2 flex items-center justify-between">

                    <div className="flex items-center rounded-lg border border-gray-200">

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1.5 text-gray-500 hover:bg-gray-100"
                      >
                        <Minus size={14} />
                      </button>

                      <span className="w-7 text-center text-xs font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1.5 text-gray-500 hover:bg-gray-100"
                      >
                        <Plus size={14} />
                      </button>

                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="rounded-md p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={15} />
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* Order options */}
      <div className="border-t border-gray-100 p-4">

        {/* Note */}
        <div className="mb-3">
          <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-500">
            <FileText size={13} />
            Order Note
          </label>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Special instructions..."
            className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Discount */}
        <div className="mb-3">
          <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-500">
            <Tag size={13} />
            Discount
          </label>

          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
              $
            </span>

            <input
              type="number"
              min="0"
              value={discount}
              onChange={(e) =>
                setDiscount(Number(e.target.value))
              }
              className="w-full rounded-lg border border-gray-200 py-2 pl-7 pr-3 text-xs outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Payment */}
        <div className="mb-4">
          <label className="mb-1 flex items-center gap-1 text-xs font-medium text-gray-500">
            <CreditCard size={13} />
            Payment Method
          </label>

          <div className="grid grid-cols-3 gap-2">

            {['Cash', 'Card', 'Mobile'].map((method) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`rounded-lg border py-2 text-xs font-medium transition ${
                  paymentMethod === method
                    ? 'border-blue-600 bg-blue-50 text-blue-600'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                }`}
              >
                {method}
              </button>
            ))}

          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2 text-sm">

          <div className="flex justify-between text-gray-500">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600">
              <span>Discount</span>
              <span>-${discount.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between text-gray-500">
            <span>Tax (5%)</span>
            <span>${tax.toFixed(2)}</span>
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

        <button

          onClick={onPlaceOrder}
          disabled={cart.length === 0}
          className="mt-5 w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-400"
        >
          Place Order
        </button>

      </div>

    </div>
  )
}

export default OrderCart
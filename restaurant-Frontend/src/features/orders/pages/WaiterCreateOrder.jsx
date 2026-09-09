import { useMemo, useState,useEffect } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../../../context/AuthContext'
import {
  ArrowLeft,
  Search,
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import MenuItemCard from '../components/MenuItemCard'
import MenuCategoryTabs from '../components/MenuCategoryTabs'

import useMenu from '../../menu/hooks/useMenu'
import useTable from '../../tables/hooks/useTable'
import useOrder from '../hooks/useOrder'

function WaiterCreateOrder() {
  const { user } = useAuth()

  const navigate = useNavigate()

  // ------------------------------------------------------------
  // Menu
  // ------------------------------------------------------------

  const {
    menuItems,
    loading: menuLoading,
    error: menuError,
  } = useMenu()



  // ------------------------------------------------------------
  // Order
  // ------------------------------------------------------------

  const {
    createNewOrder,
    loading: orderLoading,
    error: orderError,
  } = useOrder()

  // ------------------------------------------------------------
  // Table
  // ------------------------------------------------------------
  const {
  tables,
  loading: tableLoading,
  error: tableError,
} = useTable()

  // ------------------------------------------------------------
  // UI State
  // ------------------------------------------------------------

  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const [cart, setCart] = useState([])

  const [customer, setCustomer] =
    useState('Walk-in Customer')

const [selectedTableId, setSelectedTableId] = useState('')

  const [note, setNote] = useState('')

  const [discount, setDiscount] = useState(0)

  const [paymentMethod, setPaymentMethod] =
    useState('Cash')

  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
  if (!selectedTableId && tables.length > 0) {
    const availableTable = tables.find(
      (table) => table.status === 'AVAILABLE'
    )

    if (availableTable) {
      setSelectedTableId(availableTable.id)
    }
  }
}, [tables, selectedTableId])

  // ------------------------------------------------------------
  // Filter Menu
  // ------------------------------------------------------------

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' ||
        item.category === activeCategory

      const matchesSearch =
        item.name
          ?.toLowerCase()
          .includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [
    menuItems,
    activeCategory,
    search,
  ])

  // ------------------------------------------------------------
  // Cart
  // ------------------------------------------------------------

  const addToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (cartItem) =>
          cartItem.id === item.id
      )

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity:
                  cartItem.quantity + 1,
              }
            : cartItem
        )
      }

      return [
        ...currentCart,
        {
          ...item,
          quantity: 1,
        },
      ]
    })
  }

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity,
            }
          : item
      )
    )
  }

  const removeItem = (id) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== id
      )
    )
  }

  // ------------------------------------------------------------
  // Totals
  // ------------------------------------------------------------

  const subtotal = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum +
        Number(item.price) *
          item.quantity,
      0
    )
  }, [cart])

  const discountedSubtotal = Math.max(
    subtotal - Number(discount),
    0
  )

  const tax =
    discountedSubtotal * 0.05

  const total =
    discountedSubtotal + tax

  // ------------------------------------------------------------
  // Place Order
  // ------------------------------------------------------------

  const handlePlaceOrder = async () => {
    if (cart.length === 0) {
      return
    }

    try {

      const orderData = {
        tableId: Number(selectedTableId),

        subtotal: subtotal,

        discount: Number(discount),

        tax: tax,

        totalAmount: total,

        paymentMethod:
          paymentMethod,

        note: note || null,

        items: cart.map((item) => ({
          menuItemId: item.id,

          quantity:
            item.quantity,

          specialInstructions:
            note || null,
        })),
      }

      console.log(
        'Sending waiter order:',
        orderData
      )

      const createdOrder =
        await createNewOrder(
          orderData
        )
        toast.success(
        `Order ${createdOrder.orderNumber} created successfully!`
        )

      // --------------------------------------------------------
      // Convert backend response to UI order
      // --------------------------------------------------------
      const selectedTable = tables.find(
        (t) => t.id === Number(selectedTableId)
      )
      const uiOrder = {
        id: `#ORD-${createdOrder.id}`,

        customer,

        table: selectedTable
          ? `Table ${selectedTable.tableNumber}`
          : 'Unknown Table',

        items: cart,

        subtotal,

        discount,

        tax,

        total,

        paymentMethod,

        note,

        status:
          createdOrder.orderStatus,

        date:
          createdOrder.orderDate,
      }

      // --------------------------------------------------------
      // Go to waiter confirmation page
      // --------------------------------------------------------

      navigate(
        '/waiter/orders/confirmation',
        {
          state: {
            order: uiOrder,
          },
        }
      )
    } catch (error) {
        console.error(
          'Failed to create waiter order:',
          error
        )

        toast.error(
          'Failed to create order. Please try again.'
        )
    }
  }

  // ------------------------------------------------------------
  // Loading
  // ------------------------------------------------------------

  if (menuLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600" />

          <p className="mt-3 text-sm text-gray-500">
            Loading menu...
          </p>
        </div>
      </div>
    )
  }

  // ------------------------------------------------------------
  // Error
  // ------------------------------------------------------------

  if (menuError) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 flex items-center justify-center">
        <div className="w-full max-w-md rounded-xl border border-red-200 bg-red-50 p-5">
          <p className="font-semibold text-red-700">
            Failed to load menu
          </p>

          <p className="mt-1 text-sm text-red-600">
            {menuError}
          </p>
        </div>
      </div>
    )
  }

  // ------------------------------------------------------------
  // Mobile Waiter UI
  // ------------------------------------------------------------

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ========================================================
          HEADER
      ======================================================== */}

      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white">

        <div className="flex h-16 items-center justify-between px-4">

          <div className="flex items-center gap-3">

            <button
              onClick={() =>
                navigate('/waiter/orders')
              }
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
            >
              <ArrowLeft size={21} />
            </button>

            <div>
              <h1 className="text-lg font-bold text-gray-900">
                New Order
              </h1>

              <p className="text-xs text-gray-500">
                Create order
              </p>
            </div>

          </div>

          {/* Cart Button */}

          <button
            onClick={() =>
              setShowCart(true)
            }
            className="relative rounded-xl bg-blue-600 p-2.5 text-white"
          >
            <ShoppingCart size={21} />

            {cart.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {cart.reduce(
                  (sum, item) =>
                    sum + item.quantity,
                  0
                )}
              </span>
            )}
          </button>

        </div>

      </header>

      {/* ========================================================
          CONTENT
      ======================================================== */}

      <main className="px-4 pb-28 pt-4">

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search menu..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        {/* Categories */}

        <div className="mt-4">

          <MenuCategoryTabs
            activeCategory={
              activeCategory
            }
            setActiveCategory={
              setActiveCategory
            }
          />

        </div>

        {/* Menu Items */}

        <div className="mt-5 grid grid-cols-2 gap-3">

          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAdd={addToCart}
              />
            ))
          ) : (
            <div className="col-span-2 rounded-xl border border-dashed border-gray-300 bg-white py-12 text-center">

              <p className="font-medium text-gray-600">
                No menu items found
              </p>

              <p className="mt-1 text-xs text-gray-400">
                Try another search.
              </p>

            </div>
          )}

        </div>

      </main>

      {/* ========================================================
          BOTTOM CART BAR
      ======================================================== */}

      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-gray-200 bg-white p-3 shadow-lg">

          <button
            onClick={() =>
              setShowCart(true)
            }
            className="flex w-full items-center justify-between rounded-xl bg-blue-600 px-4 py-3 text-white"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/20">
                <ShoppingCart
                  size={18}
                />
              </div>

              <div className="text-left">

                <p className="text-xs text-blue-100">
                  {cart.reduce(
                    (sum, item) =>
                      sum +
                      item.quantity,
                    0
                  )}{' '}
                  items
                </p>

                <p className="font-semibold">
                  View Order
                </p>

              </div>

            </div>

            <span className="font-bold">
              ${total.toFixed(2)}
            </span>

          </button>

        </div>
      )}

      {/* ========================================================
          CART DRAWER
      ======================================================== */}

      {showCart && (
        <div className="fixed inset-0 z-50">

          {/* Overlay */}

          <button
            onClick={() =>
              setShowCart(false)
            }
            className="absolute inset-0 bg-black/40"
            aria-label="Close cart"
          />

          {/* Drawer */}

          <div className="absolute bottom-0 left-0 right-0 max-h-[92vh] overflow-y-auto rounded-t-2xl bg-white">

            {/* Drawer Header */}

            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white px-4 py-4">

              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  Current Order
                </h2>

                <p className="text-xs text-gray-500">
                  {cart.reduce(
                    (sum, item) =>
                      sum +
                      item.quantity,
                    0
                  )}{' '}
                  items
                </p>
              </div>

              <button
                onClick={() =>
                  setShowCart(false)
                }
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            {/* Cart Items */}

            <div className="divide-y divide-gray-100">

              {cart.length === 0 ? (
                <div className="px-4 py-12 text-center">

                  <ShoppingCart
                    size={35}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-3 text-sm text-gray-500">
                    Your order is empty.
                  </p>

                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 p-4"
                  >
{/* Image */}
<div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-gray-100">
  {item.image ? (
    <img
      src={item.image}
      alt={item.name}
      className="h-full w-full object-cover"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center text-xl">
      🍽️
    </div>
  )}
  
</div>
                    {/* Information */}

                    <div className="min-w-0 flex-1">

                      <div className="flex justify-between gap-2">

                        <p className="truncate text-sm font-semibold text-gray-800">
                          {item.name}
                        </p>

                        <button
                          onClick={() =>
                            removeItem(
                              item.id
                            )
                          }
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2
                            size={16}
                          />
                        </button>

                      </div>

                      <p className="mt-1 text-sm text-gray-500">
                        $
                        {Number(
                          item.price
                        ).toFixed(2)}
                      </p>

                      {/* Quantity */}

                      <div className="mt-2 flex items-center justify-between">

                        <div className="flex items-center rounded-lg border border-gray-200">

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity -
                                  1
                              )
                            }
                            className="p-2 text-gray-600"
                          >
                            <Minus
                              size={14}
                            />
                          </button>

                          <span className="w-8 text-center text-sm font-semibold">
                            {
                              item.quantity
                            }
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.id,
                                item.quantity +
                                  1
                              )
                            }
                            className="p-2 text-gray-600"
                          >
                            <Plus
                              size={14}
                            />
                          </button>

                        </div>

                        <p className="font-semibold text-gray-800">
                          $
                          {(
                            Number(
                              item.price
                            ) *
                            item.quantity
                          ).toFixed(2)}
                        </p>

                      </div>

                    </div>

                  </div>
                ))
              )}

            </div>

            {/* Order Information */}

            {cart.length > 0 && (
              <div className="space-y-4 p-4">

                {/* Customer */}

                <div>

                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Customer
                  </label>

                  <input
                    value={customer}
                    onChange={(e) =>
                      setCustomer(
                        e.target.value
                      )
                    }
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />

                </div>

                {/* Table */}

                <div>

                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Table
                  </label>

                  <select
                    value={selectedTableId}
                    onChange={(e) =>
                      setSelectedTableId(Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="">Select table</option>

                    {tables
                      .filter((table) => table.status === 'AVAILABLE')
                      .map((table) => (
                        <option
                          key={table.id}
                          value={table.id}
                        >
                          Table {table.tableNumber}
                        </option>
                      ))}
                  </select>

                </div>

                {/* Note */}

                <div>

                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Note
                  </label>

                  <textarea
                    value={note}
                    onChange={(e) =>
                      setNote(
                        e.target.value
                      )
                    }
                    rows={2}
                    placeholder="Special instructions..."
                    className="w-full resize-none rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />

                </div>

                {/* Payment */}

                <div>

                  <label className="mb-1 block text-xs font-medium text-gray-600">
                    Payment Method
                  </label>

                  <select
                    value={
                      paymentMethod
                    }
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value
                      )
                    }
                    className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>
                      Cash
                    </option>

                    <option>
                      KBZPay
                    </option>

                    <option>
                      WavePay
                    </option>

                    <option>
                      Card
                    </option>
                  </select>

                </div>

                {/* Totals */}

                <div className="rounded-xl bg-gray-50 p-4">

                  <div className="flex justify-between text-sm text-gray-500">
                    <span>
                      Subtotal
                    </span>

                    <span>
                      $
                      {subtotal.toFixed(
                        2
                      )}
                    </span>
                  </div>

                  <div className="mt-2 flex justify-between text-sm text-gray-500">
                    <span>
                      Tax
                    </span>

                    <span>
                      $
                      {tax.toFixed(2)}
                    </span>
                  </div>

                  <div className="my-3 border-t border-gray-200" />

                  <div className="flex justify-between">

                    <span className="font-semibold text-gray-900">
                      Total
                    </span>

                    <span className="text-xl font-bold text-blue-600">
                      $
                      {total.toFixed(2)}
                    </span>

                  </div>

                </div>

                {/* Error */}

                {orderError && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {orderError}
                  </div>
                )}

                {/* Place Order */}

                <button
                  onClick={
                    handlePlaceOrder
                  }
                  disabled={
                    orderLoading ||
                    cart.length === 0
                  }
                  className="w-full rounded-xl bg-blue-600 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {orderLoading
                    ? 'Creating Order...'
                    : `Place Order • $${total.toFixed(
                        2
                      )}`}
                </button>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  )
}

export default WaiterCreateOrder
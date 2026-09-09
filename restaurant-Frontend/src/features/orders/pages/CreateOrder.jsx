import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import DashboardLayout from '../../../components/layout/DashboardLayout'


import MenuItemCard from '../components/MenuItemCard'
import MenuCategoryTabs from '../components/MenuCategoryTabs'
import OrderCart from '../components/OrderCart'

import useMenu from '../../menu/hooks/useMenu'
import useOrder from '../hooks/useOrder'
import useTable from '../../tables/hooks/useTable'

function CreateOrder() {
  const navigate = useNavigate()

  const {
    menuItems,
    loading: menuLoading,
    error: menuError,
  } = useMenu()

  const {
    createNewOrder,
    loading: orderLoading,
    error: orderError,
  } = useOrder()

  const {
    tables,
    loading: tableLoading,
    error: tableError,
  } = useTable()

  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState([])

  const [customer, setCustomer] =
    useState('Walk-in Customer')

  const [table, setTable] = useState('')

  const [note, setNote] = useState('')
  const [discount, setDiscount] = useState(0)

  const [paymentMethod, setPaymentMethod] =
    useState('Cash')

  useEffect(() => {
    if (!table && tables.length > 0) {
      const availableTable = tables.find(
        (item) => String(item.status).toUpperCase() === 'AVAILABLE'
      )

      if (availableTable) {
        setTable(String(availableTable.id))
      }
    }
  }, [tables, table])

  // ------------------------------------------------------------
  // Filter menu items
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
  }, [menuItems, activeCategory, search])

  // ------------------------------------------------------------
  // Cart
  // ------------------------------------------------------------

  const addToCart = (item) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (cartItem) => cartItem.id === item.id
      )

      if (existingItem) {
        return currentCart.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: cartItem.quantity + 1,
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
          ? { ...item, quantity }
          : item
      )
    )
  }

  const removeItem = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    )
  }

  // ------------------------------------------------------------
  // Totals
  // ------------------------------------------------------------

  const subtotal = useMemo(() => {
    return cart.reduce(
      (sum, item) =>
        sum + Number(item.price) * item.quantity,
      0
    )
  }, [cart])

  const discountedSubtotal = Math.max(
    subtotal - Number(discount),
    0
  )

  const tax = discountedSubtotal * 0.05

  const total = discountedSubtotal + tax

  // ------------------------------------------------------------
  // Place Order
  // ------------------------------------------------------------

const handlePlaceOrder = async () => {

    if (cart.length === 0) {
        return
    }

    try {

      const selectedTableId = Number(table)

      if (!selectedTableId) {
        throw new Error('Please select a table.')
      }

      const orderData = {
          tableId: selectedTableId,
          waiterId: 1,

          subtotal: subtotal,
          discount: Number(discount),
          tax: tax,
          totalAmount: total,

          paymentMethod: paymentMethod,
          note: note || null,

          items: cart.map((item) => ({
              menuItemId: item.id,
              quantity: item.quantity,
              specialInstructions: note || null,
          })),
      }

        console.log(
            'Sending order:',
            orderData
        )

        const createdOrder =
            await createNewOrder(orderData)

        console.log(
            'Created order:',
            createdOrder
        )

        const uiOrder = {
            id: `#ORD-${createdOrder.id}`,

            customer,

            table,

            items: cart,

            subtotal,

            discount,

            tax,

            total,

            paymentMethod,

            note,

            status: createdOrder.orderStatus,

            date: createdOrder.orderDate,
        }

        navigate('/orders/confirmation', {
            state: {
                order: uiOrder,
            },
        })

    } catch (error) {

        console.error(
            'Failed to create order:',
            error
        )
    }
}

  // ------------------------------------------------------------
  // Loading
  // ------------------------------------------------------------

  if (menuLoading || tableLoading) {
    return (
      <>
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-sm text-gray-500">
            Loading menu...
          </p>
        </div>
      </>
    )
  }

  // ------------------------------------------------------------
  // Error
  // ------------------------------------------------------------

  if (menuError || tableError) {
    return (
      <>
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="font-medium text-red-700">
            Failed to load menu
          </p>

          <p className="mt-1 text-sm text-red-600">
            {menuError || tableError}
          </p>
        </div>
      </>
    )
  }

  return (
    <>

      {/* Header */}

      <div className="mb-6 flex items-center gap-4">

        <button
          onClick={() => navigate('/waiter/orders')}
          className="rounded-lg border border-gray-200 bg-white p-2 text-gray-500 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Create Order
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Select menu items and create a new order.
          </p>
        </div>

      </div>

      {/* Order Error */}

      {orderError && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {orderError}
        </div>
      )}

      {/* Main */}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">

        {/* Menu */}

        <div className="min-w-0">

          {/* Search */}

          <div className="relative mb-4">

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
              placeholder="Search menu items..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

          </div>

          {/* Categories */}

          <MenuCategoryTabs
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />

          {/* Items */}

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAdd={addToCart}
                />
              ))
            ) : (
              <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">

                <p className="font-medium text-gray-600">
                  No menu items found
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Try another search or category.
                </p>

              </div>
            )}

          </div>

        </div>

        {/* Cart */}

        <div className="xl:sticky xl:top-6 xl:h-[calc(100vh-8rem)]">

          <OrderCart
            cart={cart}
            updateQuantity={updateQuantity}
            removeItem={removeItem}
            subtotal={subtotal}
            tax={tax}
            discount={discount}
            total={total}
            customer={customer}
            table={table}
            tables={tables}
            note={note}
            setCustomer={setCustomer}
            setTable={setTable}
            setNote={setNote}
            setDiscount={setDiscount}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            onPlaceOrder={handlePlaceOrder}
            loading={orderLoading}
          />

        </div>

      </div>

    </>
  )
}

export default CreateOrder
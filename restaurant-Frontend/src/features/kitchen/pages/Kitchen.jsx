import { RefreshCw } from 'lucide-react'
import { useState,useEffect,useCallback } from 'react'
import useKitchen from '../hooks/useKitchen'
import toast from 'react-hot-toast'
import KitchenOrderList
  from '../components/KitchenOrderList'
import useKitchenWebSocket from '../hooks/useKitchenWebSocket'


function Kitchen() {

  const {
    orders,
    loading,
    error,
    fetchOrders,
    addOrUpdateOrder,
    changeStatus,
  } = useKitchen()
const [updatingOrderId, setUpdatingOrderId] =
  useState(null)


const handleOrderReceived = useCallback(
    (event) => {

        console.log(
            'Kitchen WebSocket event:',
            event
        )

        if (
            event.eventType ===
            'ORDER_CREATED'
        ) {

            addOrUpdateOrder(
                event.order
            )

            toast.success(
                `New order ${event.order.orderNumber} received!`,
                {
                    duration: 5000,
                }
            )
        }

    },
    [addOrUpdateOrder]
)

useKitchenWebSocket(handleOrderReceived)

const handleChangeStatus = async (
  orderId,
  status
) => {

  try {

    setUpdatingOrderId(orderId)

    await changeStatus(
      orderId,
      status
    )

  } catch (error) {

    console.error(
      'Failed to change order status:',
      error
    )

  } finally {

    setUpdatingOrderId(null)

  }
}


  if (loading) {

    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">

        <p className="text-sm text-gray-500">
          Loading kitchen...
        </p>

      </div>
    )
  }


  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}

      <header className="sticky top-0 z-10 border-b bg-white">

        <div className="flex items-center justify-between px-4 py-4">

          <div>

            <h1 className="text-xl font-bold text-gray-900">
              RMS- Kitchen
            </h1>

            <p className="text-xs text-gray-500">
              Manage restaurant orders
            </p>

          </div>


          <button
            type="button"
            onClick={fetchOrders}
            className="rounded-xl p-3 hover:bg-gray-100"
          >

            <RefreshCw size={20} />

          </button>

        </div>

      </header>


      {/* Content */}

      <main className="mx-auto max-w-2xl p-4">

        {/* Error */}

        {error && (

          <div className="mb-4 rounded-xl bg-red-50 p-4">

            <p className="text-sm font-medium text-red-700">
              {error}
            </p>

          </div>

        )}


        {/* Statistics */}

        <div className="mb-5 grid grid-cols-3 gap-3">

          <div className="rounded-xl bg-white p-3">

            <p className="text-xs text-gray-400">
              Pending
            </p>

            <p className="mt-1 text-2xl font-bold">
              {
                orders.filter(
                  (o) =>
                    o.status === 'PENDING'
                ).length
              }
            </p>

          </div>


          <div className="rounded-xl bg-white p-3">

            <p className="text-xs text-gray-400">
              Preparing
            </p>

            <p className="mt-1 text-2xl font-bold">
              {
                orders.filter(
                  (o) =>
                    o.status === 'PREPARING'
                ).length
              }
            </p>

          </div>


          <div className="rounded-xl bg-white p-3">

            <p className="text-xs text-gray-400">
              Ready
            </p>

            <p className="mt-1 text-2xl font-bold">
              {
                orders.filter(
                  (o) =>
                    o.status === 'READY'
                ).length
              }
            </p>

          </div>

        </div>


        {/* Orders */}

            <KitchenOrderList
            orders={orders}
            onChangeStatus={handleChangeStatus}
            updatingOrderId={updatingOrderId}
            />

      </main>

    </div>
  )
}


export default Kitchen
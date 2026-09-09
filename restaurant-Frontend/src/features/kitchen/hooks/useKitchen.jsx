import {
  useCallback,
  useEffect,
  useState,
} from 'react'

import {
  getKitchenOrders,
  updateOrderStatus,
} from '../api/kitchenApi'


function useKitchen() {

  const [orders, setOrders] = useState([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState(null)


  /*
  |--------------------------------------------------------------------------
  | Fetch Orders
  |--------------------------------------------------------------------------
  */

  const fetchOrders = useCallback(
    async () => {

      try {

        setLoading(true)
        setError(null)

        const data =
          await getKitchenOrders()

        setOrders(data)

      } catch (error) {

        console.error(
          'Failed to fetch kitchen orders:',
          error
        )

        setError(
          error.response?.data?.message ||
          'Failed to load kitchen orders.'
        )

      } finally {

        setLoading(false)

      }

    },
    []
  )


  /*
  |--------------------------------------------------------------------------
  | Change Status
  |--------------------------------------------------------------------------
  */

  const changeStatus = async (
    orderId,
    status
  ) => {

    try {

      const updatedOrder =
        await updateOrderStatus(
          orderId,
          status
        )

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.id === orderId
            ? {
                ...order,
                ...updatedOrder,
              }
            : order
        )
      )

      return updatedOrder

    } catch (error) {

      console.error(
        'Failed to update order status:',
        error
      )

      throw error
    }
  }
  const addOrUpdateOrder = useCallback((incomingOrder) => {
  setOrders((currentOrders) => {
    const existingIndex = currentOrders.findIndex(
      (order) => order.id === incomingOrder.id
    )

    if (existingIndex === -1) {
      return [incomingOrder, ...currentOrders]
    }

    return currentOrders.map((order) =>
      order.id === incomingOrder.id
        ? incomingOrder
        : order
    )
  })
}, [])


  /*
  |--------------------------------------------------------------------------
  | Initial Load
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    fetchOrders()

  }, [fetchOrders])


  return {
    orders,
    loading,
    error,
    addOrUpdateOrder,

    fetchOrders,
    changeStatus,
  }
}


export default useKitchen
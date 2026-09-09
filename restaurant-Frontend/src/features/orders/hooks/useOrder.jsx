import { useCallback, useEffect, useState } from 'react'

import {
    getOrders,
    getOrder,
    createOrder,
    updateOrderStatus,
    cancelOrder,
    deleteOrder,
} from '../api/orderApi'

function useOrder() {

    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    // ============================================================
    // GET ALL ORDERS
    // ============================================================

    const fetchOrders = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)

            const data = await getOrders()

            setOrders(data)
        } catch (err) {
            console.error(
                'Failed to fetch orders:',
                err
            )

            setError(
                err.response?.data?.message ||
                'Failed to load orders'
            )
        } finally {
            setLoading(false)
        }
    }, [])
    

    // ============================================================
    // GET SINGLE ORDER
    // ============================================================

    const fetchOrder = async (id) => {
        try {
            const data = await getOrder(id)

            return data
        } catch (err) {
            console.error(
                'Failed to fetch order:',
                err
            )

            throw err
        }
    }

    // ============================================================
    // CREATE ORDER
    // ============================================================

    const createNewOrder = async (orderData) => {
        try {
            const newOrder =
                await createOrder(orderData)

            setOrders((current) => [
                newOrder,
                ...current,
            ])

            return newOrder
        } catch (err) {
            console.error(
                'Failed to create order:',
                err
            )

            throw err
        }
    }

    const addOrUpdateOrder = useCallback((newOrder) => {
        setOrders((currentOrders) => {
            const exists = currentOrders.some(
                (order) => order.id === newOrder.id
            )

            if (exists) {
                return currentOrders.map((order) =>
                    order.id === newOrder.id
                        ? newOrder
                        : order
                )
            }

            return [newOrder, ...currentOrders]
        })
    }, [])

    // ============================================================
    // UPDATE STATUS
    // ============================================================

    const changeOrderStatus =useCallback( async (
        id,
        status
    ) => {
        try {
            const updatedOrder =
                await updateOrderStatus(
                    id,
                    status
                )

            setOrders((current) =>
                current.map((order) =>
                    order.id === id
                        ? updatedOrder
                        : order
                )
            )

            return updatedOrder
        } catch (err) {
            console.error(
                'Failed to update order status:',
                err
            )

            throw err
        }
    },[]
)

    // ============================================================
    // CANCEL
    // ============================================================

    const cancelExistingOrder = async (id) => {
        try {
            const updatedOrder =
                await cancelOrder(id)

            setOrders((current) =>
                current.map((order) =>
                    order.id === id
                        ? updatedOrder
                        : order
                )
            )

            return updatedOrder
        } catch (err) {
            console.error(
                'Failed to cancel order:',
                err
            )

            throw err
        }
    }

    // ============================================================
    // DELETE
    // ============================================================

    const removeOrder = async (id) => {
        try {
            await deleteOrder(id)

            setOrders((current) =>
                current.filter(
                    (order) =>
                        order.id !== id
                )
            )
        } catch (err) {
            console.error(
                'Failed to delete order:',
                err
            )

            throw err
        }
    }


            // ============================================================
    // INITIAL LOAD
    // ============================================================

    useEffect(() => {
        fetchOrders()
    }, [fetchOrders])

    return {
        orders,
        loading,
        error,

        fetchOrders,
        fetchOrder,

        // IMPORTANT:
        // CreateOrder.jsx is using this exact name
        createNewOrder,
        addOrUpdateOrder,

        changeOrderStatus,
        cancelExistingOrder,
        removeOrder,
    }
}

export default useOrder
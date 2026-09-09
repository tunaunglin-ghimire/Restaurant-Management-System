import apiClient from '../../../api/axiosClient'

// ============================================================
// GET ALL ORDERS
// ============================================================

export const getOrders = async () => {
    const response = await apiClient.get('/orders')
    return response.data
}

// ============================================================
// GET ORDER BY ID
// ============================================================

export const getOrder = async (id) => {
    const response = await apiClient.get(`/orders/${id}`)
    return response.data
}

// ============================================================
// CREATE ORDER
// ============================================================

export const createOrder = async (orderData) => {
    const response = await apiClient.post(
        '/orders',
        orderData
    )

    return response.data
}

// ============================================================
// UPDATE ORDER STATUS
// ============================================================

export const updateOrderStatus = async (
    id,
    status
) => {
    const response = await apiClient.patch(
        `/orders/${id}/status`,
        {
            status,
        }
    )

    return response.data
}

// ============================================================
// CANCEL ORDER
// ============================================================

export const cancelOrder = async (id) => {
    const response = await apiClient.patch(
        `/orders/${id}/cancel`
    )

    return response.data
}

// ============================================================
// DELETE ORDER
// ============================================================

export const deleteOrder = async (id) => {
    const response = await apiClient.delete(
        `/orders/${id}`
    )

    return response.data
}
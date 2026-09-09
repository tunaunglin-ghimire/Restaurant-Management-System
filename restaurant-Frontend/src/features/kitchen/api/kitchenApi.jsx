import apiClient from '../../../api/axiosClient'


/*
|--------------------------------------------------------------------------
| Get Kitchen Orders
|--------------------------------------------------------------------------
|
| GET /orders/kitchen
|
| Expected response:
|
| [
|   {
|     id: 101,
|     tableNumber: 5,
|     status: "PENDING",
|     createdAt: "2026-08-27T12:30:00",
|
|     items: [
|       {
|         menuItemId: 1,
|         menuItemName: "Chicken Fried Rice",
|         quantity: 2
|       },
|       {
|         menuItemId: 4,
|         menuItemName: "Coca Cola",
|         quantity: 1
|       }
|     ]
|   }
| ]
|
|--------------------------------------------------------------------------
*/

export const getKitchenOrders = async () => {

  const response = await apiClient.get(
    '/orders'
  )

  return response.data
}


/*
|--------------------------------------------------------------------------
| Update Order Status
|--------------------------------------------------------------------------
|
| PATCH /orders/{orderId}/status
|
| Request:
|
| {
|   "status": "PREPARING"
| }
|
| Expected response:
|
| {
|   "id": 101,
|   "status": "PREPARING"
| }
|
|--------------------------------------------------------------------------
*/

export const updateOrderStatus = async (
  orderId,
  status
) => {

  const response = await apiClient.patch(
    `/orders/${orderId}/status`,
    {
      status,
    }
  )

  return response.data
}
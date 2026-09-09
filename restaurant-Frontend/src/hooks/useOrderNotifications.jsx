import { useEffect } from 'react'
import toast from 'react-hot-toast'

import {
  connectOrderWebSocket,
  disconnectOrderWebSocket,
} from '../websocket/orderSocket'

const useOrderNotifications = (role) => {

  useEffect(() => {

    connectOrderWebSocket(
      (order) => {

        const status =
          order.status

        // -----------------------------
        // KITCHEN
        // -----------------------------

        if (
          role === 'KITCHEN' &&
          status === 'PENDING'
        ) {
          toast(
            `New order ${order.orderNumber}`,
            {
              icon: '🍳',
            }
          )
        }

        // -----------------------------
        // WAITER
        // -----------------------------

        if (
          role === 'WAITER' &&
          status === 'READY'
        ) {
          toast.success(
            `${order.orderNumber} is ready!`,
            {
              icon: '🔔',
            }
          )
        }

      }
    )

    return () => {
      disconnectOrderWebSocket()
    }

  }, [role])
}

export default useOrderNotifications
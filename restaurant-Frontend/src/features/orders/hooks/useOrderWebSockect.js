import { useEffect } from 'react'

import {
  connectOrderWebSocket,
  disconnectOrderWebSocket,
} from '../../../websocket/orderSocket'

export const useOrderWebSocket = (onOrderReceived) => {
  useEffect(() => {
    connectOrderWebSocket({
      topics: ['/topic/waiter'],
      onMessage: onOrderReceived,
    })

    return () => {
      disconnectOrderWebSocket()
    }
  }, [onOrderReceived])
}
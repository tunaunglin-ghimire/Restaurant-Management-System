import { useEffect } from 'react'

import {
    connectOrderWebSocket,
    disconnectOrderWebSocket,
} from '../../../websocket/orderWebSocket'

const useWaiterWebSocket = (
    onOrderReceived
) => {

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

export default useWaiterWebSocket
import { useEffect } from 'react'

import {
    connectOrderWebSocket,
    disconnectOrderWebSocket,
} from '../../../websocket/orderSocket'

const useKitchenWebSocket = (
    onOrderReceived
) => {

    useEffect(() => {

        connectOrderWebSocket({
            topics: ['/topic/kitchen'],

            onMessage: onOrderReceived,
        })

        return () => {
            disconnectOrderWebSocket()
        }

    }, [onOrderReceived])
}

export default useKitchenWebSocket
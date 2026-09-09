import { Client } from '@stomp/stompjs'

const WS_URL =
  import.meta.env.VITE_WS_URL ?? 'ws://localhost:8080/ws'

let stompClient = null

export const connectOrderWebSocket = ({
  topics = [],
  onMessage,
}) => {
  if (stompClient?.active) {
    return
  }

  stompClient = new Client({
    brokerURL: WS_URL,
    reconnectDelay: 5000,

    onConnect: () => {
      topics.forEach((topic) => {
        stompClient.subscribe(topic, (message) => {
          if (!message.body) return

          try {
            const data = JSON.parse(message.body)
            onMessage?.(data)
          } catch (error) {
            console.error('Failed to parse WebSocket message:', error)
          }
        })
      })
    },

    onDisconnect: () => {
      console.log('Order WebSocket disconnected')
    },

    onStompError: (frame) => {
      console.error('STOMP error:', frame)
    },

    onWebSocketError: (error) => {
      console.error('WebSocket error:', error)
    },
  })

  stompClient.activate()
}

export const disconnectOrderWebSocket = () => {
  if (!stompClient) return

  stompClient.deactivate()
  stompClient = null
}

import { Client } from '@stomp/stompjs'

const WS_URL = 'ws://localhost:8080/ws'

let stompClient = null

export const connectOrderWebSocket = ({
  topics,
  onMessage,
}) => {
  if (stompClient?.active) {
    console.log('WebSocket already connected')
    return
  }

  stompClient = new Client({
    brokerURL: WS_URL,

    reconnectDelay: 5000,

    onConnect: () => {
      console.log('WebSocket connected')

      topics.forEach((topic) => {
        console.log(`Subscribing to ${topic}`)

        stompClient.subscribe(topic, (message) => {
          if (!message.body) return

          try {
            const order = JSON.parse(message.body)

            console.log(
              `WebSocket message from ${topic}:`,
              order
            )

            onMessage(order)
          } catch (error) {
            console.error(
              'Failed to parse WebSocket message:',
              error
            )
          }
        })
      })
    },

    onDisconnect: () => {
      console.log('WebSocket disconnected')
    },

    onStompError: (frame) => {
      console.error(
        'STOMP error:',
        frame
      )
    },

    onWebSocketError: (error) => {
      console.error(
        'WebSocket error:',
        error
      )
    },
  })

  stompClient.activate()
}

export const disconnectOrderWebSocket = () => {
  if (stompClient) {
    stompClient.deactivate()
    stompClient = null
  }
}
package com.rms.restaurant.controller;

import com.rms.restaurant.dto.OrderEvent;
import com.rms.restaurant.dto.order.OrderResponseDTO;
import com.rms.restaurant.enums.OrderEventType;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

@Controller
@RequiredArgsConstructor
public class OrderWebSocketController {

    private final SimpMessagingTemplate messagingTemplate;

    // ---------------------------------------------------------
    // NEW ORDER
    // Admin + Kitchen
    // ---------------------------------------------------------

    public void broadcastNewOrder(
            OrderResponseDTO order
    ) {

        OrderEvent event = new OrderEvent(
                OrderEventType.ORDER_CREATED,
                order
        );

        // Kitchen
        messagingTemplate.convertAndSend(
                "/topic/kitchen",
                event
        );

        // Admin
        messagingTemplate.convertAndSend(
                "/topic/orders",
                event
        );
    }


    // ---------------------------------------------------------
    // ORDER STATUS CHANGED
    // Waiter + Admin
    // ---------------------------------------------------------

    public void broadcastOrderStatusChanged(
            OrderResponseDTO order
    ) {

        OrderEvent event = new OrderEvent(
                OrderEventType.ORDER_STATUS_CHANGED,
                order
        );

        // Waiter
        messagingTemplate.convertAndSend(
                "/topic/waiter",
                event
        );

        // Admin
        messagingTemplate.convertAndSend(
                "/topic/orders",
                event
        );
    }
}
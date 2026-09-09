package com.rms.restaurant.controller;

import com.rms.restaurant.entity.Order;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class orderWebSocketController {
    @MessageMapping("/new-order")

    @SendTo("/topic/order")
    public Order broadcastOrder(Order order){
        return order;
    }
}

package com.rms.restaurant.dto;


import com.rms.restaurant.dto.order.OrderResponseDTO;
import com.rms.restaurant.entity.Order;
import com.rms.restaurant.enums.OrderEventType;

public class OrderEvent {

    private OrderEventType eventType;
    private OrderResponseDTO order;

    public OrderEvent() {
    }

    public OrderEvent(
            OrderEventType eventType,
            OrderResponseDTO  order) {

        this.eventType = eventType;
        this.order = order;
    }

    public OrderEventType getEventType() {
        return eventType;
    }

    public void setEventType(OrderEventType eventType) {
        this.eventType = eventType;
    }

    public OrderResponseDTO  getOrder() {
        return order;
    }

    public void setOrder(OrderResponseDTO  order) {
        this.order = order;
    }
}

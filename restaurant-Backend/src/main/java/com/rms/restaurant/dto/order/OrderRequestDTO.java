package com.rms.restaurant.dto.order;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;

@Getter
@Setter
public class OrderRequestDTO {

    private Long tableId;

    private BigDecimal discount;
    private String paymentMethod;
    private String note;

    private List<OrderItemRequestDTO> items;

    @Getter
    @Setter
    public static class OrderItemRequestDTO {

        private Long menuItemId;
        private Integer quantity;
        private String specialInstructions;
    }
}
package com.rms.restaurant.dto.order;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequestDTO {
    private Long tableId;
    private Long waiterId;
    private List<OrderItemRequestDTO> items;

    @Data
    public static class OrderItemRequestDTO {
        private Long menuItemId;
        private Integer quantity;
        private String specialInstructions;
    }
}
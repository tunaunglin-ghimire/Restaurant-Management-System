package com.rms.restaurant.dto.order;

import com.rms.restaurant.entity.Employee;
import com.rms.restaurant.enums.OrderStatus;
import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Builder
public class OrderResponseDTO {

    private Long id;

    private String orderNumber;

    private String customer;

    private String table;

    private List<OrderItemResponseDTO> items;

    private BigDecimal subtotal;

    private BigDecimal discount;

    private BigDecimal tax;

    private BigDecimal total;

    private String paymentMethod;

    private String note;

    private OrderStatus status;

    private LocalDateTime date;
    private String waiter;

    @Getter
    @Builder
    public static class OrderItemResponseDTO {

        private Long id;

        private Long menuItemId;

        private String name;

        private BigDecimal price;

        private Integer quantity;

        private BigDecimal subtotal;

        private String image;
    }
}
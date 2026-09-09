package com.rms.restaurant.dto.report;

import com.rms.restaurant.enums.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record RecentOrderDTO(
        Long id,
        String orderNumber,
        String waiterName,
        BigDecimal total,
        OrderStatus status,
        LocalDateTime createdAt
) {
}

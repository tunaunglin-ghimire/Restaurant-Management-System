package com.rms.restaurant.dto.report;

import java.math.BigDecimal;

public record ReportSummaryDTO(
        BigDecimal totalRevenue,
        Long totalOrders,
        BigDecimal averageOrderValue,
        Long itemsSold
) {
}
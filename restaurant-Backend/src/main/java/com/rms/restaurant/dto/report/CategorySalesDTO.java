package com.rms.restaurant.dto.report;

import java.math.BigDecimal;

public record CategorySalesDTO(
        String category,
        Long quantitySold,
        BigDecimal revenue
) {
}
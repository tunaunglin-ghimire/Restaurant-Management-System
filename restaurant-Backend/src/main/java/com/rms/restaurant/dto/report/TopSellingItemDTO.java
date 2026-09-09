package com.rms.restaurant.dto.report;

import java.math.BigDecimal;

public record TopSellingItemDTO(
        Long id,
        String name,
        Long quantitySold,
        BigDecimal revenue
) {
}
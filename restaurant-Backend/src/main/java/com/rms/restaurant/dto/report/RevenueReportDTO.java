package com.rms.restaurant.dto.report;

import java.math.BigDecimal;
import java.time.LocalDate;

public record RevenueReportDTO(
        LocalDate date,
        BigDecimal revenue
) {
}
package com.rms.restaurant.dto.employee;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record EmployeeResponse(
        Long id,

        String name,

        String email,

        String phone,

        EmployeeRole role,

        BigDecimal salary,

        LocalDateTime createdAt,

        LocalDateTime updatedAt
) {

}

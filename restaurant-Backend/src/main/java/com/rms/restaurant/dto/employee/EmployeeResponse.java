package com.rms.restaurant.dto.employee;

import com.rms.restaurant.enums.Role;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record EmployeeResponse(

        Long id,

        String name,

        String email,

        String phone,

        BigDecimal salary,

        String username,

        Role role,

        boolean enabled,

        LocalDateTime createdAt,

        LocalDateTime updatedAt

) {
}
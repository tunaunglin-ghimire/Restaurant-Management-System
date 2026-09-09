package com.rms.restaurant.dto.employee;

import com.rms.restaurant.enums.Role;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record EmployeeCreateRequest(

        @NotBlank(message = "Employee name is required")
        String name,

        @NotBlank(message = "Email is required")
        @Email(message = "Invalid email format")
        String email,

        @NotBlank(message = "Phone number is required")
        String phone,

        @NotNull(message = "Salary is required")
        @Positive(message = "Salary must be greater than zero")
        BigDecimal salary,

        @NotBlank(message = "Username is required")
        String username,

        @NotBlank(message = "Password is required")
        @Size(min = 6, message = "Password must be at least 6 characters")
        String password,

        @NotNull(message = "Role is required")
        Role role,

        Boolean enabled
) {
}
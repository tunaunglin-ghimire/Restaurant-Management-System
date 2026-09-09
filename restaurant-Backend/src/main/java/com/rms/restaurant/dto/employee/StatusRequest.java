package com.rms.restaurant.dto.employee;

import jakarta.validation.constraints.NotNull;

public record StatusRequest(

        @NotNull(message = "Enabled status is required")
        Boolean enabled

) {
}
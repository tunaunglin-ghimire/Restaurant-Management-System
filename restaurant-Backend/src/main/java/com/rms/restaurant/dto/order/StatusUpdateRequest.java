package com.rms.restaurant.dto.order;

import com.rms.restaurant.enums.OrderStatus;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class StatusUpdateRequest {

    private OrderStatus status;
}
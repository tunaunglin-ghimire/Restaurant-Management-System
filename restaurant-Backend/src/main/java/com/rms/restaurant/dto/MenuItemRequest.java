package com.rms.restaurant.dto;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class MenuItemRequest {

    private String name;

    private String category;

    private BigDecimal price;

    private Boolean available;
}
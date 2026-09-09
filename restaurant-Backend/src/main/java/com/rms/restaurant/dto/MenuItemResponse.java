package com.rms.restaurant.dto;

import lombok.Builder;
import lombok.Getter;

import java.math.BigDecimal;

@Getter
@Builder
public class MenuItemResponse {

    private Long id;

    private String name;

    private String category;

    private BigDecimal price;

    private Boolean available;

    private String imageUrl;
}
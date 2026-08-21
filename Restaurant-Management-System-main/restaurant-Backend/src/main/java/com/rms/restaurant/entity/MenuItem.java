package com.rms.restaurant.entity;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "menu_item")


@Builder

public class MenuItem{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "menu_item_id")
    private Long menuItemId;
     @Column(name = "item_name", nullable = false)
    private String itemName;
     @Column(name = "category", nullable = false)
    private String category;
     @Column(name = "price", nullable = false)
    private double price;
     @Column(name = "availability_status", nullable = false)
    private boolean availabilityStatus;

    public MenuItem(){

    }

    public MenuItem(Long menuItemId, String itemName, String category, double price, boolean availabilityStatus){
        this.menuItemId= menuItemId;
        this.itemName= itemName;
        this.category = category;
        this.price = price;
        this.availabilityStatus = availabilityStatus;
    }

    public long getMenuItemId(){

        return menuItemId;
    }

    public void setMenuiItemId(Long menuItemId){

        this.menuItemId = menuItemId;
    }

    public String getItemName(){

        return itemName;
    }

    public void setItemName(String itemName){

        this.itemName = itemName;
    }

    public String getCategory(){

        return category;
    }

    public void setCategory(String category){

        this.category = category;
    }

    public double getPrice(){

        return price;
    }

    public void setPrice(double price){

        this.price = price;
    }

    public boolean getAvailabilityStatus(){

        return availabilityStatus;
    }

    public void setAvailabilityStatus(boolean availabilityStatus){

        this.availabilityStatus = availabilityStatus;
    }

}
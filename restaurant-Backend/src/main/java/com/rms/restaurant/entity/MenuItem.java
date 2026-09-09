package com.rms.restaurant.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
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
    @JsonProperty("id")
    private Long menuItemId;
     @Column(name = "item_name", nullable = false)
     @JsonProperty("name")
    private String itemName;
     @Column(name = "category", nullable = false)
    private String category;
     @Column(name = "price", nullable = false)
    private BigDecimal price;
    @JsonProperty("available")
     @Column(name = "availability_status", nullable = false)
    private Boolean availabilityStatus;
    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "image_public_id", length = 300)
    private String imagePublicId;



    public MenuItem(){

    }

    public MenuItem(Long menuItemId, String itemName, String category, BigDecimal price, boolean availabilityStatus){
        this.menuItemId= menuItemId;
        this.itemName= itemName;
        this.category = category;
        this.price = price;
        this.availabilityStatus = availabilityStatus;
    }

    public MenuItem(Long menuItemId, String itemName, String category, BigDecimal price, Boolean availabilityStatus, String imageUrl, String imagePublicId) {
        this.menuItemId = menuItemId;
        this.itemName = itemName;
        this.category = category;
        this.price = price;
        this.availabilityStatus = availabilityStatus;
        this.imageUrl = imageUrl;
        this.imagePublicId = imagePublicId;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public Long getMenuItemId(){

        return menuItemId;
    }

    public void setMenuItemId(Long menuItemId){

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

    public BigDecimal getPrice(){
        return price;
    }

    public void setPrice(BigDecimal price){

        this.price = price;
    }
    public String getImagePublicId() {
        return imagePublicId;
    }

    public void setImagePublicId(String imagePublicId) {
        this.imagePublicId = imagePublicId;
    }

    public Boolean getAvailabilityStatus(){

        return availabilityStatus;
    }

    public void setAvailabilityStatus(Boolean availabilityStatus){

        this.availabilityStatus = availabilityStatus;
    }

}
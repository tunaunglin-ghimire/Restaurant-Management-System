package com.rms.restaurant.entity;

import com.rms.restaurant.enums.TableStatus;
import jakarta.persistence.*;

@Entity
@Table(name = "restaurant_tables")
public class RestaurantTable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int tableNumber;

    @Enumerated(EnumType.STRING)
    private TableStatus status;


    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public int getTableNumber() {
        return tableNumber;
    }
    public void setTableNumber(int tableNumber) {
        this.tableNumber = tableNumber;
    }

    // Return Type ကို TableStatus သို့ ပြောင်းပေးပါ
    public TableStatus getStatus() {
        return status;
    }

    // Parameter Type ကို TableStatus သို့ ပြောင်းပေးပါ
    public void setStatus(TableStatus status) {
        this.status = status;
    }
}
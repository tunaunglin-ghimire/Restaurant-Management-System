package com.rms.restaurant.controller;

import com.rms.restaurant.entity.RestaurantTable;
import com.rms.restaurant.service.TableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tables")
@CrossOrigin(origins = "*")
public class TableController {

    @Autowired
    private TableService tableService;

    @GetMapping
    public List<RestaurantTable> getAllTables() {
        return tableService.getAllTables();
    }

    @PostMapping
    public RestaurantTable createTable(@RequestBody RestaurantTable table) {
        return tableService.saveTable(table);
    }

    @PutMapping("/{id}")
    public RestaurantTable updateTable(@PathVariable Long id, @RequestBody RestaurantTable tableDetails) {
        RestaurantTable table = tableService.getTableById(id)
                .orElseThrow(() -> new RuntimeException("Table not found"));

        table.setTableNumber(tableDetails.getTableNumber());
        table.setStatus(tableDetails.getStatus());

        return tableService.saveTable(table);
    }

    @DeleteMapping("/{id}")
    public String deleteTable(@PathVariable Long id) {
        tableService.deleteTable(id);
        return "Table deleted successfully";
    }
}
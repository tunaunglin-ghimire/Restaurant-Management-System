package com.rms.restaurant.controller;

import com.rms.restaurant.entity.MenuItem;
import com.rms.restaurant.entity.RestaurantTable;
import com.rms.restaurant.enums.TableStatus;
import com.rms.restaurant.service.TableService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tables")
@CrossOrigin(origins = "http://localhost:5174")
public class TableController {

    @Autowired
    private TableService tableService;

    @GetMapping
    public List<RestaurantTable> getAllTables() {
        return tableService.getAllTables();
    }

    @GetMapping("/{id}")
    public ResponseEntity<RestaurantTable> getTableById(@PathVariable Long id) {
        return tableService.getTableById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    @PostMapping
    public RestaurantTable createTable(@RequestBody RestaurantTable table) {
        return tableService.saveTable(table);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RestaurantTable> updateTable(@PathVariable Long id, @RequestBody RestaurantTable tableDetails) {
        return tableService.getTableById(id)
                .map(table -> {
                    table.setTableNumber(tableDetails.getTableNumber());
                    table.setStatus(tableDetails.getStatus());
                    RestaurantTable updatedTable = tableService.saveTable(table);
                    return ResponseEntity.ok(updatedTable);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public String deleteTable(@PathVariable Long id) {
        tableService.deleteTable(id);
        return "Table deleted successfully";
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<RestaurantTable> updateStatus(
            @PathVariable Long id,
            @RequestBody StatusRequest request
    ) {
        return tableService.getTableById(id)
                .map(table -> {
                    table.setStatus(request.status());

                    RestaurantTable updatedTable =
                            tableService.saveTable(table);

                    return ResponseEntity.ok(updatedTable);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    public record StatusRequest(TableStatus status) {}

}
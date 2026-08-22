package com.rms.restaurant.controller;

import com.rms.restaurant.entity.MenuItem;
import com.rms.restaurant.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.awt.*;
import java.util.List;

@RestController
@RequestMapping("/api/menuitems")

public class MenuItemController {

    private final MenuItemService menuItemService;

    @Autowired
    public MenuItemController(MenuItemService menuItemService){
        this.menuItemService = menuItemService;
    }

    @PostMapping
    public MenuItem createMenuItem(@RequestBody MenuItem menuItem){
        return menuItemService.saveMenuItem(menuItem);
    }

    @GetMapping
    public List<MenuItem> getAllMenuItem(){
        return menuItemService.getALlMenuItem();
    }

    @GetMapping("/{menuItemId}")
    public ResponseEntity<MenuItem> getMenuItemById(@PathVariable Long menuItemId){
        return menuItemService.getMenuItemById(menuItemId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{menuItemId}")
    public ResponseEntity<MenuItem> updateMenuItem(@PathVariable long menuItemId, @RequestBody MenuItem menuItem){
        try{
            MenuItem updated = menuItemService.updateMenuItem(menuItemId, menuItem);
            return ResponseEntity.ok(updated);
        }catch (RuntimeException e){
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{menuItemId}")
    public ResponseEntity<String> deleteMenuItemById(@PathVariable long menuItemId){
        try{
            menuItemService.deleteMenuItem(menuItemId);
            return ResponseEntity.ok("MenuItem updated successfully with id" + menuItemId);
        }catch (RuntimeException e){
            return ResponseEntity.notFound().build();
        }
    }


}

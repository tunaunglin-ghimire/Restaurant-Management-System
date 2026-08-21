package com.rms.restaurant.controller;

import com.rms.restaurant.entity.MenuItem;
import com.rms.restaurant.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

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
    public List<MenuItem> getAllMEnuItem(){
        return menuItemService.getALlMenuItem();
    }


}

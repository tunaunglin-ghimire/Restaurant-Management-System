package com.rms.restaurant.service;
import com.rms.restaurant.entity.Employee;
import com.rms.restaurant.entity.MenuItem;
import com.rms.restaurant.repository.EmployeeRepository;
import com.rms.restaurant.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import  java.util.Optional;

@Service

public class MenuItemService {
    @Autowired
    private MenuItemRepository menuItemRepository;

    public List<MenuItem> getALlMenuItem() {
        return menuItemRepository.findAll();
    }

    public Optional<MenuItem> getMenuItemById(Long menuItemId){

        return menuItemRepository.findById(menuItemId);
    }

    public List<MenuItem> getMenuItemByCategory(String category){

        return menuItemRepository.findByCategory(category);
    }

    public MenuItem saveMenuItem(MenuItem menuItem){

        return menuItemRepository.save(menuItem);
    }

    public void deleteMenuItem(Long menuItemId){

        menuItemRepository.deleteById(menuItemId);
    }

    public MenuItem updateMenuItem(Long menuItemId, MenuItem updatedMenuItem){
        return menuItemRepository.findById(menuItemId).map(existingItem -> {
            existingItem.setItemName(updatedMenuItem.getItemName());
            existingItem.setPrice(updatedMenuItem.getPrice());
            existingItem.setCategory(updatedMenuItem.getCategory());
            existingItem.setAvailabilityStatus(updatedMenuItem.getAvailabilityStatus());
            return  menuItemRepository.save(existingItem);
        }).orElseThrow(() -> new RuntimeException("MenuItem not found with id:" + menuItemId));
    }
}





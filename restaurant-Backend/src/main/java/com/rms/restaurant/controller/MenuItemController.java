package com.rms.restaurant.controller;

import com.rms.restaurant.dto.MenuItemRequest;
import com.rms.restaurant.dto.MenuItemResponse;
import com.rms.restaurant.entity.MenuItem;
import com.rms.restaurant.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/menuitems")
@CrossOrigin(origins = "http://localhost:5174")
public class MenuItemController {

    private final MenuItemService menuItemService;

    @Autowired
    public MenuItemController(MenuItemService menuItemService) {
        this.menuItemService = menuItemService;
    }

    @PostMapping(
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<MenuItem> createMenuItem(
            @RequestPart("data") MenuItemRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) throws IOException {

        MenuItem menuItem = menuItemService.createMenuItem(
                request,
                image
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(menuItem);
    }

    @GetMapping
    public ResponseEntity<List<MenuItem>> getAllMenuItem() {
        return ResponseEntity.ok(
                menuItemService.getALlMenuItem()
        );
    }

    @GetMapping("/{menuItemId}")
    public ResponseEntity<MenuItem> getMenuItemById(
            @PathVariable Long menuItemId
    ) {
        return menuItemService.getMenuItemById(menuItemId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping(
            value = "/{id}",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<MenuItem> updateMenuItem(
            @PathVariable Long id,
            @RequestPart("data") MenuItemRequest request,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) throws IOException {

        MenuItem menuItem = menuItemService.updateMenuItem(
                id,
                request,
                image
        );

        return ResponseEntity.ok(menuItem);
    }

    @DeleteMapping("/{menuItemId}")
    public ResponseEntity<String> deleteMenuItemById(
            @PathVariable Long menuItemId
    ) {
        try {
            menuItemService.deleteMenuItem(menuItemId);

            return ResponseEntity.ok(
                    "MenuItem deleted successfully with id "
                            + menuItemId
            );

        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // ⭐ THIS IS THE IMPORTANT ONE
    @PatchMapping("/{menuItemId}/availability")
    public ResponseEntity<MenuItem> updateAvailability(
            @PathVariable Long menuItemId,
            @RequestBody AvailabilityRequest request
    ) {
        try {

            if (request.available() == null) {
                return ResponseEntity.badRequest().build();
            }

            MenuItem updated =
                    menuItemService.updateAvailability(
                            menuItemId,
                            request.available()
                    );

            return ResponseEntity.ok(updated);

        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    public record AvailabilityRequest(Boolean available) {
    }
}
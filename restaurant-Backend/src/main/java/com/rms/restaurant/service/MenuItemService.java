package com.rms.restaurant.service;

import com.rms.restaurant.dto.MenuItemRequest;
import com.rms.restaurant.entity.MenuItem;
import com.rms.restaurant.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class MenuItemService {

    private final MenuItemRepository menuItemRepository;
    private final CloudinaryService cloudinaryService;

    @Autowired
    public MenuItemService(
            MenuItemRepository menuItemRepository,
            CloudinaryService cloudinaryService
    ) {
        this.menuItemRepository = menuItemRepository;
        this.cloudinaryService = cloudinaryService;
    }

    // --------------------------------------------------
    // GET ALL
    // --------------------------------------------------

    public List<MenuItem> getALlMenuItem() {
        return menuItemRepository.findAll();
    }

    // --------------------------------------------------
    // GET BY ID
    // --------------------------------------------------

    public Optional<MenuItem> getMenuItemById(Long menuItemId) {
        return menuItemRepository.findById(menuItemId);
    }

    // --------------------------------------------------
    // GET BY CATEGORY
    // --------------------------------------------------

    public List<MenuItem> getMenuItemByCategory(String category) {
        return menuItemRepository.findByCategory(category);
    }

    // --------------------------------------------------
    // CREATE
    // --------------------------------------------------

    public MenuItem createMenuItem(
            MenuItemRequest request,
            MultipartFile image
    ) throws IOException {

        MenuItem menuItem = new MenuItem();

        menuItem.setItemName(request.getName());
        menuItem.setCategory(request.getCategory());
        menuItem.setPrice(request.getPrice());
        menuItem.setAvailabilityStatus(request.getAvailable());

        // Upload image to Cloudinary
        if (image != null && !image.isEmpty()) {

            Map<String, Object> uploadResult =
                    cloudinaryService.uploadImage(image);

            menuItem.setImageUrl(
                    (String) uploadResult.get("secure_url")
            );

            menuItem.setImagePublicId(
                    (String) uploadResult.get("public_id")
            );
        }

        return menuItemRepository.save(menuItem);
    }

    // --------------------------------------------------
    // UPDATE
    // --------------------------------------------------

    public MenuItem updateMenuItem(
            Long menuItemId,
            MenuItemRequest request,
            MultipartFile image
    ) throws IOException {

        return menuItemRepository.findById(menuItemId)
                .map(existingItem -> {

                    existingItem.setItemName(
                            request.getName()
                    );

                    existingItem.setCategory(
                            request.getCategory()
                    );

                    existingItem.setPrice(
                            request.getPrice()
                    );

                    existingItem.setAvailabilityStatus(
                            request.getAvailable()
                    );

                    /*
                     * If a new image was selected,
                     * upload it to Cloudinary.
                     */
                    if (image != null && !image.isEmpty()) {

                        try {

                            /*
                             * Delete the old image first
                             * if it exists.
                             */
                            if (existingItem.getImagePublicId() != null
                                    && !existingItem.getImagePublicId().isBlank()) {

                                cloudinaryService.deleteImage(
                                        existingItem.getImagePublicId()
                                );
                            }

                            /*
                             * Upload new image.
                             */
                            Map<String, Object> uploadResult =
                                    cloudinaryService.uploadImage(image);

                            existingItem.setImageUrl(
                                    (String) uploadResult.get("secure_url")
                            );

                            existingItem.setImagePublicId(
                                    (String) uploadResult.get("public_id")
                            );

                        } catch (IOException e) {
                            throw new RuntimeException(
                                    "Failed to upload menu item image",
                                    e
                            );
                        }
                    }

                    /*
                     * If no new image was selected,
                     * the existing image remains unchanged.
                     */

                    return menuItemRepository.save(existingItem);

                })
                .orElseThrow(() ->
                        new RuntimeException(
                                "MenuItem not found with id: "
                                        + menuItemId
                        )
                );
    }

    // --------------------------------------------------
    // DELETE
    // --------------------------------------------------

    public void deleteMenuItem(Long menuItemId) {

        MenuItem menuItem =
                menuItemRepository.findById(menuItemId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "MenuItem not found with id: "
                                                + menuItemId
                                )
                        );

        /*
         * Delete image from Cloudinary
         * before deleting database record.
         */
        if (menuItem.getImagePublicId() != null
                && !menuItem.getImagePublicId().isBlank()) {

            try {
                cloudinaryService.deleteImage(
                        menuItem.getImagePublicId()
                );
            } catch (IOException e) {
                throw new RuntimeException(
                        "Failed to delete menu item image",
                        e
                );
            }
        }

        menuItemRepository.delete(menuItem);
    }

    // --------------------------------------------------
    // UPDATE AVAILABILITY
    // --------------------------------------------------

    public MenuItem updateAvailability(
            Long menuItemId,
            boolean available
    ) {

        return menuItemRepository.findById(menuItemId)
                .map(existingItem -> {

                    existingItem.setAvailabilityStatus(
                            available
                    );

                    return menuItemRepository.save(
                            existingItem
                    );
                })
                .orElseThrow(() ->
                        new RuntimeException(
                                "MenuItem not found with id: "
                                        + menuItemId
                        )
                );
    }
}
package com.rms.restaurant.repository;

import com.rms.restaurant.entity.OrderItem;
import com.rms.restaurant.dto.report.CategorySalesDTO;
import com.rms.restaurant.dto.report.TopSellingItemDTO;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderItemRepository
        extends JpaRepository<OrderItem, Long> {


    /*
     * ============================================================
     * TOTAL ITEMS SOLD
     * ============================================================
     */

    @Query("""
        SELECT COALESCE(SUM(oi.quantity), 0)
        FROM OrderItem oi
        JOIN oi.order o
        WHERE o.orderStatus = com.rms.restaurant.enums.OrderStatus.COMPLETED
        AND o.orderDate >= :start
        AND o.orderDate < :end
    """)
    Long countItemsSold(
            LocalDateTime start,
            LocalDateTime end
    );


    /*
     * ============================================================
     * TOP SELLING ITEMS
     * ============================================================
     */

    @Query("""
        SELECT new com.rms.restaurant.dto.report.TopSellingItemDTO(
            mi.menuItemId,
            mi.itemName,
            SUM(oi.quantity),
            SUM(oi.subtotal)
        )
        FROM OrderItem oi
        JOIN oi.order o
        JOIN oi.menuItem mi
        WHERE o.orderStatus =
            com.rms.restaurant.enums.OrderStatus.COMPLETED
        AND o.orderDate >= :start
        AND o.orderDate < :end
        GROUP BY mi.menuItemId, mi.itemName
        ORDER BY SUM(oi.quantity) DESC
    """)
    List<TopSellingItemDTO> findTopSellingItems(
            LocalDateTime start,
            LocalDateTime end
    );


    /*
     * ============================================================
     * SALES BY CATEGORY
     * ============================================================
     */

    @Query("""
        SELECT new com.rms.restaurant.dto.report.CategorySalesDTO(
            mi.category,
            SUM(oi.quantity),
            SUM(oi.subtotal)
        )
        FROM OrderItem oi
        JOIN oi.order o
        JOIN oi.menuItem mi
        WHERE o.orderStatus =
            com.rms.restaurant.enums.OrderStatus.COMPLETED
        AND o.orderDate >= :start
        AND o.orderDate < :end
        GROUP BY mi.category
        ORDER BY SUM(oi.subtotal) DESC
    """)
    List<CategorySalesDTO> findSalesByCategory(
            LocalDateTime start,
            LocalDateTime end
    );
}
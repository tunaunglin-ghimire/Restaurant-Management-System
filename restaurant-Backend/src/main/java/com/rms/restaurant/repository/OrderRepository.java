package com.rms.restaurant.repository;

import com.rms.restaurant.entity.Order;
import com.rms.restaurant.enums.OrderStatus;
import com.rms.restaurant.dto.report.CategorySalesDTO;
import com.rms.restaurant.dto.report.RevenueReportDTO;
import com.rms.restaurant.dto.report.TopSellingItemDTO;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByOrderStatus(OrderStatus orderStatus);
    List<Order> findByTableId(Long tableId);;
    @Query("""
        SELECT COALESCE(SUM(o.totalAmount), 0)
        FROM Order o
        WHERE o.orderStatus = :status
        AND o.orderDate >= :start
        AND o.orderDate < :end
    """)
    BigDecimal calculateRevenue(
            @Param("status") OrderStatus status,
            @Param("start") LocalDateTime start,

            @Param("end") LocalDateTime end
    );
    @Query("""
        SELECT COUNT(o)
        FROM Order o
        WHERE o.orderStatus = :status
        AND o.orderDate >= :start
        AND o.orderDate < :end
    """)
    Long countOrders(
            @Param("status") OrderStatus status,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );
    @Query("""
        SELECT COALESCE(AVG(o.totalAmount), 0)
        FROM Order o
        WHERE o.orderStatus = :status
        AND o.orderDate >= :start
        AND o.orderDate < :end
    """)
    BigDecimal calculateAverageOrderValue(
            @Param("status") OrderStatus status,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );
    @Query("""
        SELECT o
        FROM Order o
        WHERE o.orderStatus = :status
        AND o.orderDate >= :start
        AND o.orderDate < :end
        ORDER BY o.orderDate ASC
    """)
    List<Order> findOrdersForRevenueReport(
            @Param("status") OrderStatus status,
            @Param("start") LocalDateTime start,
            @Param("end") LocalDateTime end
    );
    List<Order> findTop10ByOrderByOrderDateDesc();
}
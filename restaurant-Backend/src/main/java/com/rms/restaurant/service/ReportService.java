package com.rms.restaurant.service;

import com.rms.restaurant.dto.report.*;
import com.rms.restaurant.entity.Order;
import com.rms.restaurant.enums.OrderStatus;
import com.rms.restaurant.repository.OrderItemRepository;
import com.rms.restaurant.repository.OrderRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReportService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;


    /*
     * ============================================================
     * SUMMARY
     * ============================================================
     */

    public ReportSummaryDTO getSummary(
            LocalDate startDate,
            LocalDate endDate
    ) {

        LocalDateTime start =
                startDate.atStartOfDay();

        LocalDateTime end =
                endDate.plusDays(1).atStartOfDay();


        BigDecimal revenue =
                orderRepository.calculateRevenue(
                        OrderStatus.COMPLETED,
                        start,
                        end
                );


        Long orders =
                orderRepository.countOrders(
                        OrderStatus.COMPLETED,
                        start,
                        end
                );


        BigDecimal average =
                orderRepository.calculateAverageOrderValue(
                        OrderStatus.COMPLETED,
                        start,
                        end
                );


        Long itemsSold =
                orderItemRepository.countItemsSold(
                        start,
                        end
                );


        return new ReportSummaryDTO(
                revenue,
                orders,
                average,
                itemsSold
        );
    }


    /*
     * ============================================================
     * REVENUE
     * ============================================================
     */

    public List<RevenueReportDTO> getRevenue(
            LocalDate startDate,
            LocalDate endDate
    ) {

        LocalDateTime start =
                startDate.atStartOfDay();

        LocalDateTime end =
                endDate.plusDays(1).atStartOfDay();


        List<Order> orders =
                orderRepository.findOrdersForRevenueReport(
                        OrderStatus.COMPLETED,
                        start,
                        end
                );


        Map<LocalDate, BigDecimal> grouped =
                orders.stream()
                        .collect(
                                Collectors.groupingBy(
                                        order ->
                                                order.getOrderDate()
                                                        .toLocalDate(),

                                        Collectors.mapping(
                                                Order::getTotalAmount,

                                                Collectors.reducing(
                                                        BigDecimal.ZERO,
                                                        BigDecimal::add
                                                )
                                        )
                                )
                        );


        return grouped.entrySet()
                .stream()
                .sorted(Map.Entry.comparingByKey())
                .map(entry ->
                        new RevenueReportDTO(
                                entry.getKey(),
                                entry.getValue()
                        )
                )
                .toList();
    }


    /*
     * ============================================================
     * TOP SELLING ITEMS
     * ============================================================
     */

    public List<TopSellingItemDTO> getTopSellingItems(
            LocalDate startDate,
            LocalDate endDate
    ) {

        return orderItemRepository.findTopSellingItems(
                startDate.atStartOfDay(),
                endDate.plusDays(1).atStartOfDay()
        );
    }


    /*
     * ============================================================
     * CATEGORY SALES
     * ============================================================
     */

    public List<CategorySalesDTO> getCategorySales(
            LocalDate startDate,
            LocalDate endDate
    ) {

        return orderItemRepository.findSalesByCategory(
                startDate.atStartOfDay(),
                endDate.plusDays(1).atStartOfDay()
        );
    }


    /*
     * ============================================================
     * RECENT ORDERS
     * ============================================================
     */

    public List<RecentOrderDTO> getRecentOrders() {

        return orderRepository
                .findTop10ByOrderByOrderDateDesc()
                .stream()
                .map(order ->
                        new RecentOrderDTO(
                                order.getOrderId(),
                                order.getOrderNumber(),
                                order.getWaiter().getName(),
                                order.getTotalAmount(),
                                order.getOrderStatus(),
                                order.getOrderDate()
                        )
                )
                .toList();
    }
}
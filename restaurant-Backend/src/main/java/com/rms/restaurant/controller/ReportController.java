package com.rms.restaurant.controller;

import com.rms.restaurant.dto.report.*;
import com.rms.restaurant.service.ReportService;

import lombok.RequiredArgsConstructor;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@CrossOrigin(
        origins = "http://localhost:5174"
)
public class ReportController {

    private final ReportService reportService;


    /*
     * GET
     * /api/reports/summary
     *
     * Example:
     *
     * /api/reports/summary
     *
     * /api/reports/summary?startDate=2026-08-01&endDate=2026-08-28
     */

    @GetMapping("/summary")
    public ReportSummaryDTO getSummary(

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {

        if (startDate == null) {
            startDate =
                    LocalDate.now()
                            .withDayOfMonth(1);
        }

        if (endDate == null) {
            endDate = LocalDate.now();
        }

        return reportService.getSummary(
                startDate,
                endDate
        );
    }


    /*
     * GET
     * /api/reports/revenue
     */

    @GetMapping("/revenue")
    public List<RevenueReportDTO> getRevenue(

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {

        if (startDate == null) {
            startDate =
                    LocalDate.now()
                            .withDayOfMonth(1);
        }

        if (endDate == null) {
            endDate = LocalDate.now();
        }

        return reportService.getRevenue(
                startDate,
                endDate
        );
    }


    /*
     * GET
     * /api/reports/top-items
     */

    @GetMapping("/top-items")
    public List<TopSellingItemDTO> getTopSellingItems(

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {

        if (startDate == null) {
            startDate =
                    LocalDate.now()
                            .withDayOfMonth(1);
        }

        if (endDate == null) {
            endDate = LocalDate.now();
        }

        return reportService.getTopSellingItems(
                startDate,
                endDate
        );
    }


    /*
     * GET
     * /api/reports/category-sales
     */

    @GetMapping("/category-sales")
    public List<CategorySalesDTO> getCategorySales(

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate
    ) {

        if (startDate == null) {
            startDate =
                    LocalDate.now()
                            .withDayOfMonth(1);
        }

        if (endDate == null) {
            endDate = LocalDate.now();
        }

        return reportService.getCategorySales(
                startDate,
                endDate
        );
    }


    /*
     * GET
     * /api/reports/recent-orders
     */

    @GetMapping("/recent-orders")
    public List<RecentOrderDTO> getRecentOrders() {

        return reportService.getRecentOrders();
    }
}
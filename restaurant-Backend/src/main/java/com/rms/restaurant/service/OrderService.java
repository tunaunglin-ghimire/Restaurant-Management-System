package com.rms.restaurant.service;

import com.rms.restaurant.controller.OrderWebSocketController;
import com.rms.restaurant.dto.order.OrderRequestDTO;
import com.rms.restaurant.dto.order.OrderResponseDTO;
import com.rms.restaurant.entity.*;
import com.rms.restaurant.enums.OrderStatus;
import com.rms.restaurant.enums.TableStatus;
import com.rms.restaurant.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.rms.restaurant.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {
    private final UserRepository userRepository;
    private final OrderRepository orderRepository;
    private final TableRepository tableRepository;
    private final EmployeeRepository employeeRepository;
    private final MenuItemRepository menuItemRepository;
    private final OrderWebSocketController orderWebSocketController;
    private static final BigDecimal TAX_RATE =
            new BigDecimal("0.05");

    @Transactional
    public OrderResponseDTO createOrder(OrderRequestDTO request) {

        RestaurantTable table = tableRepository
                .findById(request.getTableId())
                .orElseThrow(() ->
                        new RuntimeException("Table not found"));
        if (table.getStatus() != TableStatus.AVAILABLE) {
            throw new RuntimeException("Table is not available");
        }

        table.setStatus(TableStatus.OCCUPIED);
        tableRepository.save(table);

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            throw new RuntimeException("User not authenticated");
        }

        String username = authentication.getName();

        com.rms.restaurant.entity.User user =
                userRepository
                        .findByUsername(username)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Authenticated user not found"
                                ));

        Employee waiter =
                employeeRepository
                        .findByUserId(user.getId())
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Employee profile not found"
                                ));

        Order order = Order.builder()
                .orderNumber(generateOrderNumber())
                .table(table)
                .waiter(waiter)
                .orderStatus(OrderStatus.PENDING)
                .paymentMethod(request.getPaymentMethod())
                .note(request.getNote())
                .build();

        BigDecimal subtotal = BigDecimal.ZERO;

        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderRequestDTO.OrderItemRequestDTO itemDto
                : request.getItems()) {

            MenuItem menuItem = menuItemRepository
                    .findById(itemDto.getMenuItemId())
                    .orElseThrow(() ->
                            new RuntimeException(
                                    "Menu item not found"));

            BigDecimal unitPrice = menuItem.getPrice();

            BigDecimal itemSubtotal =
                    unitPrice.multiply(
                            BigDecimal.valueOf(
                                    itemDto.getQuantity()
                            )
                    );

            subtotal = subtotal.add(itemSubtotal);

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .menuItem(menuItem)
                    .quantity(itemDto.getQuantity())
                    .unitPrice(unitPrice)
                    .subtotal(itemSubtotal)
                    .specialInstructions(
                            itemDto.getSpecialInstructions()
                    )
                    .build();

            orderItems.add(orderItem);
        }

        BigDecimal discount =
                request.getDiscount() != null
                        ? request.getDiscount()
                        : BigDecimal.ZERO;

        if (discount.compareTo(subtotal) > 0) {
            discount = subtotal;
        }

        BigDecimal discountedSubtotal =
                subtotal.subtract(discount);

        BigDecimal tax =
                discountedSubtotal
                        .multiply(TAX_RATE)
                        .setScale(2, RoundingMode.HALF_UP);

        BigDecimal total =
                discountedSubtotal.add(tax);

        order.setOrderItems(orderItems);
        order.setSubtotal(subtotal);
        order.setDiscount(discount);
        order.setTax(tax);
        order.setTotalAmount(total);

        Order savedOrder = orderRepository.save(order);

        OrderResponseDTO response =
                convertToResponse(savedOrder);


// Kitchen receives ORDER_CREATED event
        orderWebSocketController.broadcastNewOrder(response);

        return response;
    }

    public List<OrderResponseDTO> getAllOrders() {

        return orderRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    public OrderResponseDTO getOrderById(Long id) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));

        return convertToResponse(order);
    }

    @Transactional
    public OrderResponseDTO updateOrderStatus(
            Long id,
            OrderStatus status
    ) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order not found"));

        order.setOrderStatus(status);

        Order updatedOrder =
                orderRepository.save(order);

        OrderResponseDTO response =
                convertToResponse(updatedOrder);
        orderWebSocketController
                .broadcastOrderStatusChanged(response);

        return response;
    }

    private String generateOrderNumber() {

        Long nextId =
                orderRepository.count() + 1001;

        return String.format(
                "#ORD-%04d",
                nextId
        );
    }

    private OrderResponseDTO convertToResponse(Order order) {

        List<OrderResponseDTO.OrderItemResponseDTO> items =
                order.getOrderItems()
                        .stream()
                        .map(item ->
                                OrderResponseDTO.OrderItemResponseDTO
                                        .builder()
                                        .id(item.getOrderItemId())
                                        .menuItemId(
                                                item.getMenuItem().getMenuItemId()
                                        )
                                        .name(
                                                item.getMenuItem().getItemName()
                                        )
                                        .price(
                                                item.getUnitPrice()
                                        )
                                        .quantity(
                                                item.getQuantity()
                                        )
                                        .subtotal(
                                                item.getSubtotal()
                                        )
                                        .build()
                        )
                        .toList();

        return OrderResponseDTO.builder()
                .id(order.getOrderId())
                .orderNumber(order.getOrderNumber())
                .customer("Walk-in Customer")
                .table(
                        "Table " +
                                order.getTable().getTableNumber()
                )
                .waiter(order.getWaiter().getName())
                .items(items)
                .subtotal(order.getSubtotal())
                .discount(order.getDiscount())
                .tax(order.getTax())
                .total(order.getTotalAmount())
                .paymentMethod(order.getPaymentMethod())
                .note(order.getNote())
                .status(order.getOrderStatus())
                .date(order.getOrderDate())
                .build();
    }
}
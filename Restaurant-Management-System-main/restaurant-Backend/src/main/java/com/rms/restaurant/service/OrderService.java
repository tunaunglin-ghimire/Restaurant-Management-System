package com.rms.restaurant.service;
import com.rms.restaurant.repository.OrderRepository;
import com.rms.restaurant.repository.TableRepository;
import com.rms.restaurant.dto.order.OrderRequestDTO;
import com.rms.restaurant.entity.*;
import com.rms.restaurant.enums.OrderStatus;
import com.rms.restaurant.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final TableRepository tableRepository;
    private final StaffRepository staffRepository;
    private final MenuItemRepository menuItemRepository;

    @Transactional
    public Order createOrder(OrderRequestDTO request) {
        RestaurantTable table = tableRepository.findById(request.getTableId())
                .orElseThrow(() -> new RuntimeException("Table not found"));

        Staff waiter = staffRepository.findById(request.getWaiterId())
                .orElseThrow(() -> new RuntimeException("Waiter/User not found"));

        Order order = Order.builder()
                .table(table)
                .waiter(waiter)
                .orderStatus(OrderStatus.PENDING)
                .build();

        BigDecimal totalAmount = BigDecimal.ZERO;
        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderRequestDTO.OrderItemRequestDTO itemDto : request.getItems()) {
            MenuItem menuItem = menuItemRepository.findById(itemDto.getMenuItemId())
                    .orElseThrow(() -> new RuntimeException("Menu item not found"));

            // Line 46 ကို အောက်ပါအတိုင်း ပြောင်းရေးပေးပါ -
            BigDecimal subtotal = BigDecimal.valueOf(menuItem.getPrice()).multiply(BigDecimal.valueOf(itemDto.getQuantity()));
            totalAmount = totalAmount.add(subtotal);

            OrderItem orderItem = OrderItem.builder()
                    .order(order)
                    .menuItem(menuItem)
                    .quantity(itemDto.getQuantity())
                    .subtotal(subtotal)
                    .specialInstructions(itemDto.getSpecialInstructions())
                    .build();

            orderItems.add(orderItem);
        }

        order.setOrderItems(orderItems);
        order.setTotalAmount(totalAmount);

        return orderRepository.save(order);
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Long id) {
        return orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }

    @Transactional
    public Order updateOrderStatus(Long id, OrderStatus status) {
        Order order = getOrderById(id);
        order.setOrderStatus(status);
        return orderRepository.save(order);
    }
}
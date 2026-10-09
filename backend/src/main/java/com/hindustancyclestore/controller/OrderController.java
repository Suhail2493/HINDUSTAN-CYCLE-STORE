package com.hindustancyclestore.controller;

import com.hindustancyclestore.model.*;
import com.hindustancyclestore.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    OrderRepository orderRepository;

    @Autowired
    CartRepository cartRepository;

    @Autowired
    UserRepository userRepository;

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping("/place")
    @Transactional
    public ResponseEntity<?> placeOrder(@RequestParam String shippingAddress, @RequestParam String paymentMethod) {
        User user = getAuthenticatedUser();
        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        if (cart.getItems().isEmpty()) {
            return ResponseEntity.badRequest().body("Cart is empty");
        }

        // Calculate Total
        BigDecimal totalAmount = cart.getItems().stream()
                .map(item -> item.getProduct().getPrice().multiply(new BigDecimal(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Create Order
        Order order = new Order();
        order.setUser(user);
        order.setOrderDate(LocalDateTime.now());
        order.setStatus("CONFIRMED");
        order.setTotalAmount(totalAmount);
        order.setShippingAddress(shippingAddress);
        order.setPaymentId("PAY-" + UUID.randomUUID().toString());
        order.setPaymentMethod(paymentMethod);
        order.setCarrier("HCS Express (Kushinagar Hub)");
        order.setEstimatedDeliveryDate(LocalDateTime.now().plusDays(4));
        order.setTrackingNumber("HCS-" + (100000 + (int)(Math.random() * 900000)));

        // Create Order Items
        List<OrderItem> orderItems = cart.getItems().stream().map(cartItem -> {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(cartItem.getProduct());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setPrice(cartItem.getProduct().getPrice());
            return orderItem;
        }).collect(Collectors.toList());

        order.setItems(orderItems);

        // Save Order
        orderRepository.save(order);

        // Clear Cart
        cart.getItems().clear();
        cartRepository.save(cart);

        return ResponseEntity.ok(order);
    }

    @GetMapping
    public List<Order> getUserOrders() {
        User user = getAuthenticatedUser();
        return orderRepository.findByUser(user);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getOrderById(@PathVariable Long id) {
        User user = getAuthenticatedUser();
        Order order = orderRepository.findById(id).orElse(null);
        if (order == null) {
            return ResponseEntity.notFound().build();
        }
        boolean isAdmin = "ROLE_ADMIN".equalsIgnoreCase(user.getRole()) || "admin@example.com".equalsIgnoreCase(user.getEmail());
        if (!isAdmin && (order.getUser() == null || !order.getUser().getId().equals(user.getId()))) {
            return ResponseEntity.status(403).body("Access denied");
        }
        return ResponseEntity.ok(order);
    }

    @GetMapping("/track/{trackingRef}")
    public ResponseEntity<?> trackOrder(@PathVariable String trackingRef) {
        Order order = null;
        try {
            Long orderId = Long.parseLong(trackingRef.replaceAll("[^0-9]", ""));
            order = orderRepository.findById(orderId).orElse(null);
        } catch (Exception ignored) { }

        if (order == null) {
            order = orderRepository.findByTrackingNumber(trackingRef).orElse(null);
        }

        if (order == null) {
            return ResponseEntity.status(404).body("Order not found with reference: " + trackingRef);
        }

        // Build clean tracking response payload
        Map<String, Object> response = new HashMap<>();
        response.put("orderId", order.getId());
        response.put("trackingNumber", order.getTrackingNumber() != null ? order.getTrackingNumber() : "HCS-" + (10000 + order.getId()));
        response.put("carrier", order.getCarrier() != null ? order.getCarrier() : "HCS Express Delivery");
        response.put("status", order.getStatus() != null ? order.getStatus() : "CONFIRMED");
        response.put("orderDate", order.getOrderDate());
        response.put("estimatedDeliveryDate", order.getEstimatedDeliveryDate() != null ? order.getEstimatedDeliveryDate() : (order.getOrderDate() != null ? order.getOrderDate().plusDays(4) : LocalDateTime.now().plusDays(3)));
        response.put("totalAmount", order.getTotalAmount());
        response.put("paymentMethod", order.getPaymentMethod());
        response.put("shippingAddress", order.getShippingAddress());

        List<Map<String, Object>> items = order.getItems().stream().map(i -> {
            Map<String, Object> itemMap = new HashMap<>();
            itemMap.put("id", i.getId());
            itemMap.put("quantity", i.getQuantity());
            itemMap.put("price", i.getPrice());
            if (i.getProduct() != null) {
                itemMap.put("productId", i.getProduct().getId());
                itemMap.put("name", i.getProduct().getName());
                itemMap.put("imageUrl", i.getProduct().getImageUrl());
                itemMap.put("category", i.getProduct().getCategory());
            }
            return itemMap;
        }).collect(Collectors.toList());
        response.put("items", items);

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateOrderStatus(@PathVariable Long id, @RequestParam String status, @RequestParam(required = false) String carrier) {
        User user = getAuthenticatedUser();
        boolean isAdmin = "ROLE_ADMIN".equalsIgnoreCase(user.getRole()) || "admin@example.com".equalsIgnoreCase(user.getEmail());
        if (!isAdmin) {
            return ResponseEntity.status(403).body("Only admin can update order status");
        }

        Order order = orderRepository.findById(id).orElse(null);
        if (order == null) {
            return ResponseEntity.notFound().build();
        }

        order.setStatus(status.toUpperCase());
        if (carrier != null && !carrier.isBlank()) {
            order.setCarrier(carrier);
        }
        orderRepository.save(order);
        return ResponseEntity.ok(order);
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllOrders() {
        User user = getAuthenticatedUser();
        boolean isAdmin = "ROLE_ADMIN".equalsIgnoreCase(user.getRole()) || "admin@example.com".equalsIgnoreCase(user.getEmail());
        if (!isAdmin) {
            return ResponseEntity.status(403).body("Only admin can view all orders");
        }
        return ResponseEntity.ok(orderRepository.findAll());
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getOrderStats() {
        List<Order> allOrders = orderRepository.findAll();
        BigDecimal totalSales = allOrders.stream()
                .filter(o -> "COMPLETED".equals(o.getStatus()) || "CONFIRMED".equals(o.getStatus()) || "DELIVERED".equals(o.getStatus()))
                .map(Order::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long totalOrders = allOrders.size();

        return ResponseEntity.ok(new java.util.HashMap<String, Object>() {
            {
                put("totalSales", totalSales);
                put("totalOrders", totalOrders);
            }
        });
    }
}

package com.hindustancyclestore.repository;

import com.hindustancyclestore.model.Order;
import com.hindustancyclestore.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUser(User user);
    Optional<Order> findByTrackingNumber(String trackingNumber);
}

package com.hindustancyclestore.repository;

import com.hindustancyclestore.model.Product;
import com.hindustancyclestore.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByProduct(Product product);
}

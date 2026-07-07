package com.hindustancyclestore.controller;

import com.hindustancyclestore.model.Product;
import com.hindustancyclestore.model.User;
import com.hindustancyclestore.model.Wishlist;
import com.hindustancyclestore.repository.ProductRepository;
import com.hindustancyclestore.repository.UserRepository;
import com.hindustancyclestore.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    WishlistRepository wishlistRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ProductRepository productRepository;

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<Wishlist>> getWishlist() {
        User user = getAuthenticatedUser();
        return ResponseEntity.ok(wishlistRepository.findByUser(user));
    }

    @PostMapping("/add")
    @Transactional
    public ResponseEntity<?> addToWishlist(@RequestParam Long productId) {
        User user = getAuthenticatedUser();

        if (productId == null) {
            return ResponseEntity.badRequest().body("Product ID is required");
        }

        if (wishlistRepository.existsByUserAndProductId(user, productId)) {
            return ResponseEntity.badRequest().body("Product already in wishlist");
        }

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        Wishlist item = new Wishlist();
        item.setUser(user);
        item.setProduct(product);
        wishlistRepository.save(item);

        return ResponseEntity.ok(wishlistRepository.findByUser(user));
    }

    @DeleteMapping("/remove/{productId}")
    @Transactional
    public ResponseEntity<List<Wishlist>> removeFromWishlist(@PathVariable Long productId) {
        User user = getAuthenticatedUser();
        wishlistRepository.deleteByUserAndProductId(user, productId);
        return ResponseEntity.ok(wishlistRepository.findByUser(user));
    }

    @GetMapping("/check/{productId}")
    public ResponseEntity<Boolean> checkWishlist(@PathVariable Long productId) {
        User user = getAuthenticatedUser();
        return ResponseEntity.ok(wishlistRepository.existsByUserAndProductId(user, productId));
    }
}

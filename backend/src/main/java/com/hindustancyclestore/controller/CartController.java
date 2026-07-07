package com.hindustancyclestore.controller;

import com.hindustancyclestore.model.Cart;
import com.hindustancyclestore.model.CartItem;
import com.hindustancyclestore.model.Product;
import com.hindustancyclestore.model.User;
import com.hindustancyclestore.repository.CartRepository;
import com.hindustancyclestore.repository.ProductRepository;
import com.hindustancyclestore.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import org.springframework.lang.NonNull;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    CartRepository cartRepository;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ProductRepository productRepository;

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<Cart> getCart() {
        User user = getAuthenticatedUser();
        Cart cart = cartRepository.findByUser(user).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUser(user);
            return cartRepository.save(newCart);
        });
        return ResponseEntity.ok(cart);
    }

    @PostMapping("/add")
    @Transactional
    public ResponseEntity<?> addToCart(@RequestParam @NonNull Long productId, @RequestParam int quantity) {
        User user = getAuthenticatedUser();
        Cart cart = cartRepository.findByUser(user).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUser(user);
            return cartRepository.save(newCart);
        });

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Validate quantity
        if (quantity <= 0) {
            return ResponseEntity.badRequest().body("Quantity must be greater than 0");
        }

        Optional<CartItem> existingItem = cart.getItems().stream()
                .filter(item -> item.getProduct().getId().equals(productId))
                .findFirst();

        int newQuantity;
        if (existingItem.isPresent()) {
            newQuantity = existingItem.get().getQuantity() + quantity;
        } else {
            newQuantity = quantity;
        }

        // Validate stock availability
        if (newQuantity > product.getStockQuantity()) {
            return ResponseEntity.badRequest().body("Insufficient stock. Available: " + product.getStockQuantity());
        }

        if (existingItem.isPresent()) {
            existingItem.get().setQuantity(newQuantity);
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProduct(product);
            newItem.setQuantity(newQuantity);
            cart.getItems().add(newItem);
        }

        return ResponseEntity.ok(cartRepository.save(cart));
    }

    @PutMapping("/update/{itemId}")
    @Transactional
    public ResponseEntity<?> updateCartItemQuantity(@PathVariable @NonNull Long itemId, @RequestParam int quantity) {
        User user = getAuthenticatedUser();
        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        // Validate quantity
        if (quantity <= 0) {
            return ResponseEntity.badRequest().body("Quantity must be greater than 0");
        }

        // Find the cart item
        CartItem cartItem = cart.getItems().stream()
                .filter(item -> item.getId().equals(itemId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Cart item not found"));

        // Validate stock availability
        Product product = cartItem.getProduct();
        if (quantity > product.getStockQuantity()) {
            return ResponseEntity.badRequest().body("Insufficient stock. Available: " + product.getStockQuantity());
        }

        // Update quantity
        cartItem.setQuantity(quantity);
        return ResponseEntity.ok(cartRepository.save(cart));
    }

    @DeleteMapping("/remove/{itemId}")
    @Transactional
    public ResponseEntity<Cart> removeFromCart(@PathVariable @NonNull Long itemId) {
        User user = getAuthenticatedUser();
        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getItems().removeIf(item -> item.getId().equals(itemId));
        return ResponseEntity.ok(cartRepository.save(cart));
    }

    @DeleteMapping("/clear")
    @Transactional
    public ResponseEntity<Void> clearCart() {
        User user = getAuthenticatedUser();
        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart not found"));

        cart.getItems().clear();
        cartRepository.save(cart);
        return ResponseEntity.ok().build();
    }
}

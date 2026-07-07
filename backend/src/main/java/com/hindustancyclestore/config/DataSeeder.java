package com.hindustancyclestore.config;

import com.hindustancyclestore.model.Product;
import com.hindustancyclestore.model.User;
import com.hindustancyclestore.repository.ProductRepository;
import com.hindustancyclestore.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner initData(ProductRepository productRepository, UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            // Seed Products
            if (productRepository.count() == 0) {
                Product p1 = new Product();
                p1.setName("Hero Sprint Pro");
                p1.setDescription("A robust MTB for rough terrains. Features 21-speed gears and dual disc brakes.");
                p1.setPrice(new BigDecimal("15000"));
                p1.setCategory("MTB");
                p1.setBrand("Hero");
                p1.setStockQuantity(10);
                p1.setImageUrl(
                        "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=500&q=80");

                Product p2 = new Product();
                p2.setName("Hercules Roadeo A50");
                p2.setDescription("Stylish hybrid cycle perfect for city commutes and weekend trails.");
                p2.setPrice(new BigDecimal("18500"));
                p2.setCategory("Hybrid");
                p2.setBrand("Hercules");
                p2.setStockQuantity(5);
                p2.setImageUrl(
                        "https://images.unsplash.com/photo-1485965120184-e224f7a1dbfe?auto=format&fit=crop&w=500&q=80");

                Product p3 = new Product();
                p3.setName("Firefox Bad Attitude");
                p3.setDescription("High-performance road bike for speed enthusiasts.");
                p3.setPrice(new BigDecimal("22000"));
                p3.setCategory("Road");
                p3.setBrand("Firefox");
                p3.setStockQuantity(3);
                p3.setImageUrl(
                        "https://images.unsplash.com/photo-1576435728678-35d016018c69?auto=format&fit=crop&w=500&q=80");

                productRepository.save(p1);
                productRepository.save(p2);
                productRepository.save(p3);
            }

            // Seed Users
            if (userRepository.count() == 0) {
                User user = new User();
                user.setName("Test User");
                user.setEmail("user@example.com");
                user.setPassword(passwordEncoder.encode("password123"));
                user.setRole("ROLE_USER");
                userRepository.save(user);
            }

            if (!userRepository.existsByEmail("admin@example.com")) {
                User admin = new User();
                admin.setName("Admin User");
                admin.setEmail("admin@example.com");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRole("ROLE_ADMIN");
                userRepository.save(admin);
            }
        };
    }
}

package com.hindustancyclestore.model;

import jakarta.persistence.*;
import lombok.Data;

import java.math.BigDecimal;

@Entity
@Data
@Table(name = "products")
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(length = 1000)
    private String description;

    private BigDecimal price;

    private String imageUrl; // Kept as primary thumbnail for backward compatibility

    @ElementCollection
    @CollectionTable(name = "product_media", joinColumns = @JoinColumn(name = "product_id"))
    @Column(name = "media_url", length = 1000)
    private java.util.List<String> mediaUrls = new java.util.ArrayList<>();
    // "URL" or "FILE"
    private String imageType;

    private String category; // e.g., MTB, Road, Hybrid

    private String brand;

    private Integer stockQuantity;
}

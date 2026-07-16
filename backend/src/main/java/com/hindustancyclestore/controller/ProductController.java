package com.hindustancyclestore.controller;

import com.hindustancyclestore.model.Product;
import com.hindustancyclestore.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.lang.NonNull;
import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductRepository productRepository;

    @GetMapping
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable @NonNull Long id) {
        return productRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Product createProduct(
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("price") java.math.BigDecimal price,
            @RequestParam("category") String category,
            @RequestParam("brand") String brand,
            @RequestParam("stockQuantity") Integer stockQuantity,
            @RequestParam(value = "imageType", defaultValue = "URL") String imageType,
            @RequestParam(value = "imageUrl", required = false) String imageUrl,
            @RequestParam(value = "mediaUrls", required = false) List<String> mediaUrls,
            @RequestParam(value = "mediaFiles", required = false) org.springframework.web.multipart.MultipartFile[] mediaFiles)
            throws java.io.IOException {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setPrice(price);
        product.setCategory(category);
        product.setBrand(brand);
        product.setStockQuantity(stockQuantity);
        product.setImageType(imageType);

        List<String> finalMediaUrls = new java.util.ArrayList<>();
        if (mediaUrls != null) {
            finalMediaUrls.addAll(mediaUrls);
        }

        if ("FILE".equals(imageType) && mediaFiles != null && mediaFiles.length > 0) {
            String uploadDir = "uploads";
            java.io.File directory = new java.io.File(uploadDir);
            if (!directory.exists()) {
                directory.mkdirs();
            }
            for (org.springframework.web.multipart.MultipartFile file : mediaFiles) {
                if (!file.isEmpty()) {
                    String filename = java.util.UUID.randomUUID() + "_" + file.getOriginalFilename();
                    java.io.File targetFile = new java.io.File(directory, filename);
                    file.transferTo(targetFile);
                    finalMediaUrls.add("/uploads/" + filename);
                }
            }
        }
        
        product.setMediaUrls(finalMediaUrls);
        if (!finalMediaUrls.isEmpty()) {
            product.setImageUrl(finalMediaUrls.get(0));
        } else {
            product.setImageUrl(imageUrl);
        }

        return productRepository.save(product);
    }

    @GetMapping("/category/{category}")
    public List<Product> getProductsByCategory(@PathVariable String category) {
        return productRepository.findByCategory(category);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Product> updateProduct(
            @PathVariable @NonNull Long id,
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("price") java.math.BigDecimal price,
            @RequestParam("category") String category,
            @RequestParam("brand") String brand,
            @RequestParam("stockQuantity") Integer stockQuantity,
            @RequestParam(value = "imageType", defaultValue = "URL") String imageType,
            @RequestParam(value = "imageUrl", required = false) String imageUrl,
            @RequestParam(value = "mediaUrls", required = false) List<String> mediaUrls,
            @RequestParam(value = "mediaFiles", required = false) org.springframework.web.multipart.MultipartFile[] mediaFiles) {
        
        return productRepository.findById(id).map(product -> {
            product.setName(name);
            product.setDescription(description);
            product.setPrice(price);
            product.setCategory(category);
            product.setBrand(brand);
            product.setStockQuantity(stockQuantity);
            product.setImageType(imageType);

            if ("URL".equals(imageType)) {
                List<String> urls = mediaUrls != null ? mediaUrls : new java.util.ArrayList<>();
                product.setMediaUrls(urls);
                if (!urls.isEmpty()) {
                    product.setImageUrl(urls.get(0));
                } else {
                    product.setImageUrl(imageUrl);
                }
            } else if ("FILE".equals(imageType)) {
                if (mediaFiles != null && mediaFiles.length > 0 && !mediaFiles[0].isEmpty()) {
                    List<String> finalMediaUrls = new java.util.ArrayList<>();
                    String uploadDir = "uploads";
                    java.io.File directory = new java.io.File(uploadDir);
                    if (!directory.exists()) {
                        directory.mkdirs();
                    }
                    for (org.springframework.web.multipart.MultipartFile file : mediaFiles) {
                        if (!file.isEmpty()) {
                            String filename = java.util.UUID.randomUUID() + "_" + file.getOriginalFilename();
                            java.io.File targetFile = new java.io.File(directory, filename);
                            try {
                                file.transferTo(targetFile);
                                finalMediaUrls.add("/uploads/" + filename);
                            } catch (java.io.IOException e) {
                                e.printStackTrace();
                            }
                        }
                    }
                    if (!finalMediaUrls.isEmpty()) {
                        product.setMediaUrls(finalMediaUrls);
                        product.setImageUrl(finalMediaUrls.get(0));
                    }
                }
                // If FILE and mediaFiles is empty, we keep existing mediaUrls and imageUrl intact.
            }

            return ResponseEntity.ok(productRepository.save(product));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable @NonNull Long id) {
        if (productRepository.existsById(id)) {
            productRepository.deleteById(id);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}

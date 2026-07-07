package com.hindustancyclestore.controller;

import com.hindustancyclestore.model.*;
import com.hindustancyclestore.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import org.springframework.lang.NonNull;
import java.util.List;

@RestController
@RequestMapping("/api/interactions")
public class InteractionController {

    @Autowired
    ReviewRepository reviewRepository;

    @Autowired
    QuestionRepository questionRepository;

    @Autowired
    ProductRepository productRepository;

    @Autowired
    UserRepository userRepository;

    private User getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
    }

    // --- Reviews ---

    @GetMapping("/reviews/{productId}")
    public List<Review> getProductReviews(@PathVariable @NonNull Long productId) {
        Product product = productRepository.findById(productId).orElseThrow();
        return reviewRepository.findByProduct(product);
    }

    @PostMapping("/reviews")
    public ResponseEntity<Review> addReview(@RequestParam @NonNull Long productId, @RequestBody Review reviewRequest) {
        User user = getAuthenticatedUser();
        Product product = productRepository.findById(productId).orElseThrow();

        Review review = new Review();
        review.setUser(user);
        review.setProduct(product);
        review.setRating(reviewRequest.getRating());
        review.setComment(reviewRequest.getComment());

        return ResponseEntity.ok(reviewRepository.save(review));
    }

    // --- Questions ---

    @GetMapping("/questions/{productId}")
    public List<Question> getProductQuestions(@PathVariable @NonNull Long productId) {
        Product product = productRepository.findById(productId).orElseThrow();
        return questionRepository.findByProduct(product);
    }

    @PostMapping("/questions")
    public ResponseEntity<Question> askQuestion(@RequestParam @NonNull Long productId,
            @RequestBody Question questionRequest) {
        User user = getAuthenticatedUser();
        Product product = productRepository.findById(productId).orElseThrow();

        Question question = new Question();
        question.setUser(user);
        question.setProduct(product);
        question.setQuestionText(questionRequest.getQuestionText());

        return ResponseEntity.ok(questionRepository.save(question));
    }

    @PutMapping("/questions/{id}/answer")
    public ResponseEntity<Question> answerQuestion(@PathVariable @NonNull Long id, @RequestBody String answer) {
        Question question = questionRepository.findById(id).orElseThrow();
        // Ideally verify admin role here or via SecurityConfig
        question.setAnswerText(answer);
        return ResponseEntity.ok(questionRepository.save(question));
    }
}

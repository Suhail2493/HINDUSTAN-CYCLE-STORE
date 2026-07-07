package com.hindustancyclestore.controller;

import com.hindustancyclestore.model.User;
import com.hindustancyclestore.payload.AuthRequest;
import com.hindustancyclestore.payload.AuthResponse;
import com.hindustancyclestore.payload.SignupRequest;
import com.hindustancyclestore.repository.UserRepository;
import com.hindustancyclestore.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    JwtUtils jwtUtils;

    @Autowired
    com.hindustancyclestore.repository.OtpRepository otpRepository;

    @Autowired
    com.hindustancyclestore.service.EmailService emailService;

    @PostMapping("/generate-otp")
    public ResponseEntity<?> generateOtp(@RequestParam String email) {
        System.out.println("Received OTP generation request for: " + email);
        String normalizedEmail = email.trim().toLowerCase();
        // Generate 6-digit OTP
        String otp = String.valueOf((int) (Math.random() * 900000) + 100000);

        com.hindustancyclestore.model.OtpDetails otpDetails = otpRepository.findByEmail(normalizedEmail)
                .orElse(new com.hindustancyclestore.model.OtpDetails());

        otpDetails.setEmail(normalizedEmail);
        otpDetails.setOtp(otp);
        otpDetails.setExpiryTime(java.time.LocalDateTime.now().plusMinutes(5)); // 5 mins expiry

        otpRepository.save(otpDetails);

        // Disable Backend Email Sending (Render blocks ports)
        // emailService.sendOtpEmail(normalizedEmail, otp);

        System.out.println("OTP returned in response for testing: " + otp);
        return ResponseEntity.ok("OTP sent! (Test Mode: " + otp + ")");
    }

    private boolean verifyOtp(String email, String otp) {
        String normalizedEmail = email.trim().toLowerCase();
        System.out.println("Verifying OTP for: " + normalizedEmail + " | Input OTP: " + otp);

        com.hindustancyclestore.model.OtpDetails otpDetails = otpRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new RuntimeException("OTP not generated"));

        System.out.println("Stored OTP: " + otpDetails.getOtp() + " | Expiry: " + otpDetails.getExpiryTime());

        if (otpDetails.getExpiryTime().isBefore(java.time.LocalDateTime.now())) {
            throw new RuntimeException("OTP Expired");
        }

        return otpDetails.getOtp().equals(otp);
    }

    // Login with Email + Password ONLY
    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody AuthRequest authRequest) {
        String normalizedEmail = authRequest.getEmail().trim().toLowerCase();
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(normalizedEmail, authRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        User user = userRepository.findByEmail(normalizedEmail)
                .orElseThrow(() -> new RuntimeException("Error: User is not found."));

        return ResponseEntity.ok(new AuthResponse(jwt, user.getEmail(), user.getName()));
    }

    // Signup with Email + OTP + Password
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@RequestBody SignupRequest signUpRequest) {
        String normalizedEmail = signUpRequest.getEmail().trim().toLowerCase();
        // Verify OTP FIRST
        if (!verifyOtp(normalizedEmail, signUpRequest.getOtp())) {
            return ResponseEntity.badRequest().body("Invalid or Expired OTP");
        }

        if (userRepository.existsByEmail(normalizedEmail)) {
            return ResponseEntity
                    .badRequest()
                    .body("Error: Email is already in use!");
        }

        // Create new user's account
        User user = new User();
        user.setName(signUpRequest.getName());
        user.setEmail(normalizedEmail);
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setRole("ROLE_USER");

        userRepository.save(user);

        // Clear OTP after successful signup
        otpRepository.deleteByEmail(normalizedEmail);

        return ResponseEntity.ok("User registered successfully!");
    }

    // GET current user's profile
    @GetMapping("/me")
    public ResponseEntity<?> getProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        java.util.Map<String, Object> profile = new java.util.HashMap<>();
        profile.put("name", user.getName());
        profile.put("email", user.getEmail());
        profile.put("phone", user.getPhone());
        profile.put("address", user.getAddress());
        profile.put("role", user.getRole());
        return ResponseEntity.ok(profile);
    }

    // PUT update current user's profile
    @SuppressWarnings("null")
    @PutMapping("/me")
    public ResponseEntity<?> updateProfile(@RequestBody java.util.Map<String, String> updates) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        if (updates.containsKey("name") && !updates.get("name").isBlank()) {
            user.setName(updates.get("name"));
        }
        if (updates.containsKey("phone")) {
            user.setPhone(updates.get("phone"));
        }
        if (updates.containsKey("address")) {
            user.setAddress(updates.get("address"));
        }
        user = userRepository.save(user);
        java.util.Map<String, Object> profile = new java.util.HashMap<>();
        profile.put("name", user.getName());
        profile.put("email", user.getEmail());
        profile.put("phone", user.getPhone());
        profile.put("address", user.getAddress());
        return ResponseEntity.ok(profile);
    }
}

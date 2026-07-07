package com.hindustancyclestore.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender javaMailSender;

    // @org.springframework.scheduling.annotation.Async
    public void sendOtpEmail(String to, String otp) {
        System.out.println("Async Email Task Started for: " + to);
        // try-catch removed to let Exception bubble up to Controller
        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom("noreply@hindustancyclestore.com");
        message.setTo(to);
        message.setSubject("Hindustan Cycle Store - Your OTP");
        message.setText("Your OTP for verification is: " + otp + "\n\nThis OTP is valid for 5 minutes.");

        javaMailSender.send(message);
        System.out.println("Email Sent Successfully to " + to);
    }
}

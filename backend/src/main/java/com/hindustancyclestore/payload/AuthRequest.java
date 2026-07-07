package com.hindustancyclestore.payload;

import lombok.Data;

@Data
public class AuthRequest {
    private String email;
    private String password;
    private String otp;
}

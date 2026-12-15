
package com.college.grievance.controller;

import com.college.grievance.dto.RegisterRequest;
import com.college.grievance.dto.LoginRequest;
import com.college.grievance.dto.AuthResponse;

import com.college.grievance.service.AuthService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // Student Registration
    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody RegisterRequest request) {

        String message = authService.register(request);

        return ResponseEntity.ok(message);
    }

    // Admin-only Staff Registration
    @PostMapping("/register-staff")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> registerStaff(
            @RequestBody RegisterRequest request) {

        String message = authService.registerStaff(request);

        return ResponseEntity.ok(message);
    }

    // User Login
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @RequestBody LoginRequest request) {

        AuthResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }
}

package com.aka.gifting.controller;

import com.aka.gifting.dto.ApiResponse;
import com.aka.gifting.dto.LoginRequest;
import com.aka.gifting.dto.LoginResponse;
import com.aka.gifting.entity.AdminUser;
import com.aka.gifting.repository.AdminUserRepository;
import com.aka.gifting.security.JwtTokenProvider;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "Endpoints for administrator login and session profiles")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final AdminUserRepository adminUserRepository;

    @PostMapping("/login")
    @Operation(summary = "Authenticate administrator")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        AdminUser admin = adminUserRepository.findByUsername(loginRequest.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Admin profile not found"));

        LoginResponse loginResponse = LoginResponse.builder()
                .token(jwt)
                .username(admin.getUsername())
                .email(admin.getEmail())
                .fullName(admin.getFullName())
                .role(admin.getRole().name())
                .build();

        return ResponseEntity.ok(ApiResponse.success("Authentication successful", loginResponse));
    }

    @GetMapping("/profile")
    @Operation(summary = "Get current authenticated profile")
    public ResponseEntity<ApiResponse<AdminUser>> getProfile() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || authentication.getPrincipal().equals("anonymousUser")) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthorized"));
        }

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        AdminUser admin = adminUserRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Admin profile not found"));

        // Blank password out of JSON mapping safely
        admin.setPassword(null);

        return ResponseEntity.ok(ApiResponse.success("Profile retrieved successfully", admin));
    }


    public AuthController(AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider, AdminUserRepository adminUserRepository) {
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.adminUserRepository = adminUserRepository;
    }
}

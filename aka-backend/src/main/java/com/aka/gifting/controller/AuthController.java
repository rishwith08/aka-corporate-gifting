package com.aka.gifting.controller;

import com.aka.gifting.dto.*;
import com.aka.gifting.entity.AdminUser;
import com.aka.gifting.entity.Role;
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
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication", description = "Endpoints for administrator and user session profiles")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    @Operation(summary = "Authenticate administrator or standard user")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        AdminUser user = adminUserRepository.findByUsername(loginRequest.getUsername())
                .or(() -> adminUserRepository.findByEmail(loginRequest.getUsername()))
                .orElseThrow(() -> new UsernameNotFoundException("Profile not found"));

        LoginResponse loginResponse = LoginResponse.builder()
                .token(jwt)
                .username(user.getUsername())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())
                .build();

        return ResponseEntity.ok(ApiResponse.success("Authentication successful", loginResponse));
    }

    @PostMapping("/register")
    @Operation(summary = "Register new corporate user")
    public ResponseEntity<ApiResponse<LoginResponse>> register(@Valid @RequestBody RegisterRequest registerRequest) {
        if (adminUserRepository.existsByUsername(registerRequest.getUsername())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Username is already taken"));
        }
        if (adminUserRepository.existsByEmail(registerRequest.getEmail())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Email is already registered"));
        }

        AdminUser user = AdminUser.builder()
                .username(registerRequest.getUsername())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .fullName(registerRequest.getFullName())
                .email(registerRequest.getEmail())
                .role(Role.ROLE_USER)
                .phone(registerRequest.getPhone())
                .company(registerRequest.getCompany())
                .address(registerRequest.getAddress())
                .joinedDate(java.time.LocalDate.now().toString())
                .build();

        adminUserRepository.save(user);

        // Auto-authenticate and return login response
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(registerRequest.getUsername(), registerRequest.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        LoginResponse loginResponse = LoginResponse.builder()
                .token(jwt)
                .username(user.getUsername())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())
                .build();

        return ResponseEntity.ok(ApiResponse.success("Registration and login successful", loginResponse));
    }

    @PostMapping("/forgot-password")
    @Operation(summary = "Generate a password reset token")
    public ResponseEntity<ApiResponse<String>> forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        AdminUser user = adminUserRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UsernameNotFoundException("No account found with this email: " + request.getEmail()));

        // Generate reset token (valid for 15 minutes = 900,000 ms)
        String token = tokenProvider.generateTokenForUsername(user.getUsername(), 900000);

        return ResponseEntity.ok(ApiResponse.success("Reset token generated successfully", token));
    }

    @PostMapping("/reset-password")
    @Operation(summary = "Reset password using token")
    public ResponseEntity<ApiResponse<Void>> resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        if (!tokenProvider.validateToken(request.getToken())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Invalid or expired reset token"));
        }

        String username = tokenProvider.getUsernameFromJWT(request.getToken());
        AdminUser user = adminUserRepository.findByUsername(username)
                .orElseThrow(() -> new UsernameNotFoundException("User profile not found"));

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        adminUserRepository.save(user);

        return ResponseEntity.ok(ApiResponse.success("Password reset successful"));
    }

    @PutMapping("/profile")
    @Operation(summary = "Update current user profile")
    public ResponseEntity<ApiResponse<AdminUser>> updateProfile(@Valid @RequestBody UpdateProfileRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || authentication.getPrincipal().equals("anonymousUser")) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthorized"));
        }

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        AdminUser user = adminUserRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Profile not found"));

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setCompany(request.getCompany());
        user.setAddress(request.getAddress());

        AdminUser updated = adminUserRepository.save(user);
        updated.setPassword(null); // Clear password from response

        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updated));
    }

    @PutMapping("/change-password")
    @Operation(summary = "Change current user password")
    public ResponseEntity<ApiResponse<Void>> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated() || authentication.getPrincipal().equals("anonymousUser")) {
            return ResponseEntity.status(401).body(ApiResponse.error("Unauthorized"));
        }

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        AdminUser user = adminUserRepository.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new UsernameNotFoundException("Profile not found"));

        if (!passwordEncoder.matches(request.getCurrentPassword(), user.getPassword())) {
            return ResponseEntity.badRequest().body(ApiResponse.error("Incorrect current password"));
        }

        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        adminUserRepository.save(user);

        return ResponseEntity.ok(ApiResponse.success("Password changed successfully"));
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

    @GetMapping("/users")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Get all registered users (Admin only)")
    public ResponseEntity<ApiResponse<java.util.List<AdminUser>>> getAllUsers() {
        java.util.List<AdminUser> users = adminUserRepository.findAll();
        users.forEach(u -> u.setPassword(null));
        return ResponseEntity.ok(ApiResponse.success("Users retrieved successfully", users));
    }

    public AuthController(AuthenticationManager authenticationManager, JwtTokenProvider tokenProvider, AdminUserRepository adminUserRepository, PasswordEncoder passwordEncoder) {

        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
    }
}


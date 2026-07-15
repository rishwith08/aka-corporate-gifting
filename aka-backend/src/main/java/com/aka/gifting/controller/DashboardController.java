package com.aka.gifting.controller;

import com.aka.gifting.dto.ApiResponse;
import com.aka.gifting.dto.DashboardStatsDTO;
import com.aka.gifting.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
@Tag(name = "Admin Dashboard", description = "Endpoints for summarizing system metrics")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Get system-wide stats (Admin only)", description = "Fetch item counts, pending messages, and recent inquiries")
    public ResponseEntity<ApiResponse<DashboardStatsDTO>> getDashboardStats() {
        DashboardStatsDTO stats = dashboardService.getDashboardStats();
        return ResponseEntity.ok(ApiResponse.success("Dashboard statistics compiled successfully", stats));
    }


    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }
}

package com.aka.gifting.controller;

import com.aka.gifting.dto.ApiResponse;
import com.aka.gifting.dto.QuoteRequestCreateDTO;
import com.aka.gifting.dto.QuoteRequestDTO;
import com.aka.gifting.service.QuoteRequestService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/quotes")
@Tag(name = "Quote Requests (RFQs)", description = "Endpoints for B2B RFQ creation and resolution")
public class QuoteController {

    private final QuoteRequestService quoteRequestService;

    @PostMapping
    @Operation(summary = "Submit a quote request", description = "Public endpoint for requesting customized bulk item pricing")
    public ResponseEntity<ApiResponse<QuoteRequestDTO>> submitQuoteRequest(@Valid @RequestBody QuoteRequestCreateDTO createDTO) {
        QuoteRequestDTO saved = quoteRequestService.submitQuoteRequest(createDTO);
        return new ResponseEntity<>(ApiResponse.success("Quote request submitted successfully", saved), HttpStatus.CREATED);
    }

    @GetMapping
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Get all quote requests (Admin only)", description = "Fetch and filter B2B RFQs by status")
    public ResponseEntity<ApiResponse<Page<QuoteRequestDTO>>> getQuoteRequests(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String direction) {

        Sort sort = direction.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<QuoteRequestDTO> requests = quoteRequestService.getQuoteRequests(status, pageable);
        return ResponseEntity.ok(ApiResponse.success("Quote requests retrieved successfully", requests));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Update quote request status (Admin only)", description = "Updates status flags (e.g., PENDING, APPROVED, DECLINED)")
    public ResponseEntity<ApiResponse<QuoteRequestDTO>> updateQuoteRequestStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        QuoteRequestDTO updated = quoteRequestService.updateQuoteRequestStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Quote request status updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Delete quote request (Admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteQuoteRequest(@PathVariable Long id) {
        quoteRequestService.deleteQuoteRequest(id);
        return ResponseEntity.ok(ApiResponse.success("Quote request deleted successfully"));
    }



    public QuoteController(QuoteRequestService quoteRequestService) {
        this.quoteRequestService = quoteRequestService;
    }
}

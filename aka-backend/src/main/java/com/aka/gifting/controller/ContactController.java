package com.aka.gifting.controller;

import com.aka.gifting.dto.ApiResponse;
import com.aka.gifting.dto.ContactMessageCreateDTO;
import com.aka.gifting.dto.ContactMessageDTO;
import com.aka.gifting.service.ContactMessageService;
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
@RequestMapping("/api/contact")
@Tag(name = "Contact Messages", description = "Endpoints for user inquiries and administrative tracking")
public class ContactController {

    private final ContactMessageService contactMessageService;

    @PostMapping
    @Operation(summary = "Submit a contact message", description = "Public endpoint for submitting business inquiries")
    public ResponseEntity<ApiResponse<ContactMessageDTO>> submitMessage(@Valid @RequestBody ContactMessageCreateDTO createDTO) {
        ContactMessageDTO saved = contactMessageService.submitMessage(createDTO);
        return new ResponseEntity<>(ApiResponse.success("Inquiry submitted successfully", saved), HttpStatus.CREATED);
    }

    @GetMapping
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Get all inquiries (Admin only)", description = "Fetch and filter submissions by status")
    public ResponseEntity<ApiResponse<Page<ContactMessageDTO>>> getMessages(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String direction) {

        Sort sort = direction.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<ContactMessageDTO> messages = contactMessageService.getMessages(status, pageable);
        return ResponseEntity.ok(ApiResponse.success("Inquiries retrieved successfully", messages));
    }

    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    @Operation(summary = "Update inquiry status (Admin only)", description = "Updates status flags (e.g., PENDING, REVIEWED, COMPLETED)")
    public ResponseEntity<ApiResponse<ContactMessageDTO>> updateMessageStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        ContactMessageDTO updated = contactMessageService.updateMessageStatus(id, status);
        return ResponseEntity.ok(ApiResponse.success("Inquiry status updated successfully", updated));
    }


    public ContactController(ContactMessageService contactMessageService) {
        this.contactMessageService = contactMessageService;
    }
}

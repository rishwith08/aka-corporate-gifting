package com.aka.gifting.mapper;

import com.aka.gifting.dto.QuoteRequestCreateDTO;
import com.aka.gifting.dto.QuoteRequestDTO;
import com.aka.gifting.entity.QuoteRequest;
import org.springframework.stereotype.Component;

@Component
public class QuoteRequestMapper {

    public QuoteRequestDTO toDTO(QuoteRequest entity) {
        if (entity == null) {
            return null;
        }
        return QuoteRequestDTO.builder()
                .id(entity.getId())
                .fullName(entity.getFullName())
                .email(entity.getEmail())
                .companyName(entity.getCompanyName())
                .phone(entity.getPhone())
                .projectName(entity.getProjectName())
                .productName(entity.getProductName())
                .targetQuantity(entity.getTargetQuantity())
                .logoUrl(entity.getLogoUrl())
                .message(entity.getMessage())
                .status(entity.getStatus())
                .createdAt(entity.getCreatedAt())
                .build();
    }

    public QuoteRequest toEntity(QuoteRequestCreateDTO dto) {
        if (dto == null) {
            return null;
        }
        return QuoteRequest.builder()
                .fullName(dto.getFullName())
                .email(dto.getEmail())
                .companyName(dto.getCompanyName())
                .phone(dto.getPhone())
                .projectName(dto.getProjectName())
                .productName(dto.getProductName())
                .targetQuantity(dto.getTargetQuantity())
                .logoUrl(dto.getLogoUrl())
                .message(dto.getMessage())
                .build();
    }
}

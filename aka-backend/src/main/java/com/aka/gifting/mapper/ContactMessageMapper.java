package com.aka.gifting.mapper;

import com.aka.gifting.dto.ContactMessageCreateDTO;
import com.aka.gifting.dto.ContactMessageDTO;
import com.aka.gifting.entity.ContactMessage;
import org.springframework.stereotype.Component;

@Component
public class ContactMessageMapper {

    public ContactMessageDTO toDTO(ContactMessage entity) {
        if (entity == null) {
            return null;
        }
        return ContactMessageDTO.builder()
                .id(entity.getId())
                .fullName(entity.getFullName())
                .email(entity.getEmail())
                .companyName(entity.getCompanyName())
                .phone(entity.getPhone())
                .subject(entity.getSubject())
                .message(entity.getMessage())
                .status(entity.getStatus())
                .createdAt(entity.getCreatedAt())
                .build();
    }

    public ContactMessage toEntity(ContactMessageCreateDTO dto) {
        if (dto == null) {
            return null;
        }
        return ContactMessage.builder()
                .fullName(dto.getFullName())
                .email(dto.getEmail())
                .companyName(dto.getCompanyName())
                .phone(dto.getPhone())
                .subject(dto.getSubject())
                .message(dto.getMessage())
                .build();
    }
}

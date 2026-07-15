package com.aka.gifting.service.impl;

import com.aka.gifting.dto.ContactMessageCreateDTO;
import com.aka.gifting.dto.ContactMessageDTO;
import com.aka.gifting.entity.ContactMessage;
import com.aka.gifting.exception.BadRequestException;
import com.aka.gifting.exception.ResourceNotFoundException;
import com.aka.gifting.mapper.ContactMessageMapper;
import com.aka.gifting.repository.ContactMessageRepository;
import com.aka.gifting.service.ContactMessageService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ContactMessageServiceImpl implements ContactMessageService {

    private final ContactMessageRepository contactMessageRepository;
    private final ContactMessageMapper contactMessageMapper;

    @Override
    public ContactMessageDTO submitMessage(ContactMessageCreateDTO createDTO) {
        ContactMessage contactMessage = contactMessageMapper.toEntity(createDTO);
        contactMessage.setStatus("PENDING");
        ContactMessage saved = contactMessageRepository.save(contactMessage);
        return contactMessageMapper.toDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ContactMessageDTO> getMessages(String status, Pageable pageable) {
        if (status == null || status.trim().isEmpty() || status.equalsIgnoreCase("all")) {
            return contactMessageRepository.findAll(pageable).map(contactMessageMapper::toDTO);
        }
        return contactMessageRepository.findByStatus(status.toUpperCase(), pageable).map(contactMessageMapper::toDTO);
    }

    @Override
    public ContactMessageDTO updateMessageStatus(Long id, String status) {
        ContactMessage message = contactMessageRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Contact message not found with id: " + id));

        if (status == null || status.trim().isEmpty()) {
            throw new BadRequestException("Status cannot be empty");
        }

        message.setStatus(status.toUpperCase());
        ContactMessage updated = contactMessageRepository.save(message);
        return contactMessageMapper.toDTO(updated);
    }


    public ContactMessageServiceImpl(ContactMessageRepository contactMessageRepository, ContactMessageMapper contactMessageMapper) {
        this.contactMessageRepository = contactMessageRepository;
        this.contactMessageMapper = contactMessageMapper;
    }
}

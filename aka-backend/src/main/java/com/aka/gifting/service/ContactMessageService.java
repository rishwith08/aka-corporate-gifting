package com.aka.gifting.service;

import com.aka.gifting.dto.ContactMessageCreateDTO;
import com.aka.gifting.dto.ContactMessageDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ContactMessageService {
    ContactMessageDTO submitMessage(ContactMessageCreateDTO createDTO);
    Page<ContactMessageDTO> getMessages(String status, Pageable pageable);
    ContactMessageDTO updateMessageStatus(Long id, String status);
}

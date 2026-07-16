package com.aka.gifting.service;

import com.aka.gifting.dto.QuoteRequestCreateDTO;
import com.aka.gifting.dto.QuoteRequestDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface QuoteRequestService {
    QuoteRequestDTO submitQuoteRequest(QuoteRequestCreateDTO createDTO);
    Page<QuoteRequestDTO> getQuoteRequests(String status, Pageable pageable);
    QuoteRequestDTO updateQuoteRequestStatus(Long id, String status);
    void deleteQuoteRequest(Long id);
}


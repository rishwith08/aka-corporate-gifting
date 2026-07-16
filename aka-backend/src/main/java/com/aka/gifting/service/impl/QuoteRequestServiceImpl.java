package com.aka.gifting.service.impl;

import com.aka.gifting.dto.QuoteRequestCreateDTO;
import com.aka.gifting.dto.QuoteRequestDTO;
import com.aka.gifting.entity.QuoteRequest;
import com.aka.gifting.exception.BadRequestException;
import com.aka.gifting.exception.ResourceNotFoundException;
import com.aka.gifting.mapper.QuoteRequestMapper;
import com.aka.gifting.repository.QuoteRequestRepository;
import com.aka.gifting.service.QuoteRequestService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class QuoteRequestServiceImpl implements QuoteRequestService {

    private final QuoteRequestRepository quoteRequestRepository;
    private final QuoteRequestMapper quoteRequestMapper;

    @Override
    public QuoteRequestDTO submitQuoteRequest(QuoteRequestCreateDTO createDTO) {
        QuoteRequest request = quoteRequestMapper.toEntity(createDTO);
        request.setStatus("PENDING");
        QuoteRequest saved = quoteRequestRepository.save(request);
        return quoteRequestMapper.toDTO(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<QuoteRequestDTO> getQuoteRequests(String status, Pageable pageable) {
        if (status == null || status.trim().isEmpty() || status.equalsIgnoreCase("all")) {
            return quoteRequestRepository.findAll(pageable).map(quoteRequestMapper::toDTO);
        }
        return quoteRequestRepository.findByStatus(status.toUpperCase(), pageable).map(quoteRequestMapper::toDTO);
    }

    @Override
    public QuoteRequestDTO updateQuoteRequestStatus(Long id, String status) {
        QuoteRequest request = quoteRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quote request not found with id: " + id));

        if (status == null || status.trim().isEmpty()) {
            throw new BadRequestException("Status cannot be empty");
        }

        request.setStatus(status.toUpperCase());
        QuoteRequest updated = quoteRequestRepository.save(request);
        return quoteRequestMapper.toDTO(updated);
    }

    @Override
    public void deleteQuoteRequest(Long id) {
        QuoteRequest request = quoteRequestRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Quote request not found with id: " + id));
        quoteRequestRepository.delete(request);
    }

    public QuoteRequestServiceImpl(QuoteRequestRepository quoteRequestRepository, QuoteRequestMapper quoteRequestMapper) {

        this.quoteRequestRepository = quoteRequestRepository;
        this.quoteRequestMapper = quoteRequestMapper;
    }
}

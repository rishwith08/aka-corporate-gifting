package com.aka.gifting.service.impl;

import com.aka.gifting.dto.DashboardStatsDTO;
import com.aka.gifting.dto.ContactMessageDTO;
import com.aka.gifting.dto.QuoteRequestDTO;
import com.aka.gifting.mapper.ContactMessageMapper;
import com.aka.gifting.mapper.QuoteRequestMapper;
import com.aka.gifting.repository.ContactMessageRepository;
import com.aka.gifting.repository.ProductRepository;
import com.aka.gifting.repository.ProjectRepository;
import com.aka.gifting.repository.QuoteRequestRepository;
import com.aka.gifting.service.DashboardService;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final ProductRepository productRepository;
    private final ProjectRepository projectRepository;
    private final QuoteRequestRepository quoteRequestRepository;
    private final ContactMessageRepository contactMessageRepository;
    private final QuoteRequestMapper quoteRequestMapper;
    private final ContactMessageMapper contactMessageMapper;

    @Override
    public DashboardStatsDTO getDashboardStats() {
        long totalProducts = productRepository.count();
        long totalProjects = projectRepository.count();
        long totalQuotes = quoteRequestRepository.count();
        long totalContactMessages = contactMessageRepository.count();

        long pendingQuotes = quoteRequestRepository.countByStatus("PENDING");
        long pendingContactMessages = contactMessageRepository.countByStatus("PENDING");

        // Fetch recent 5 quotes, sorted by createdAt descending
        PageRequest recentPageable = PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "createdAt"));
        
        List<QuoteRequestDTO> recentQuotes = quoteRequestRepository.findAll(recentPageable).stream()
                .map(quoteRequestMapper::toDTO)
                .collect(Collectors.toList());

        List<ContactMessageDTO> recentInquiries = contactMessageRepository.findAll(recentPageable).stream()
                .map(contactMessageMapper::toDTO)
                .collect(Collectors.toList());

        return DashboardStatsDTO.builder()
                .totalProducts(totalProducts)
                .totalProjects(totalProjects)
                .totalQuotes(totalQuotes)
                .totalContactMessages(totalContactMessages)
                .pendingQuotes(pendingQuotes)
                .pendingContactMessages(pendingContactMessages)
                .recentQuotes(recentQuotes)
                .recentInquiries(recentInquiries)
                .build();
    }


    public DashboardServiceImpl(ProductRepository productRepository, ProjectRepository projectRepository, QuoteRequestRepository quoteRequestRepository, ContactMessageRepository contactMessageRepository, QuoteRequestMapper quoteRequestMapper, ContactMessageMapper contactMessageMapper) {
        this.productRepository = productRepository;
        this.projectRepository = projectRepository;
        this.quoteRequestRepository = quoteRequestRepository;
        this.contactMessageRepository = contactMessageRepository;
        this.quoteRequestMapper = quoteRequestMapper;
        this.contactMessageMapper = contactMessageMapper;
    }
}

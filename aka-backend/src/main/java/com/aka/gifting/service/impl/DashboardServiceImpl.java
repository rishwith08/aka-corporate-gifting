package com.aka.gifting.service.impl;

import com.aka.gifting.dto.DashboardStatsDTO;
import com.aka.gifting.dto.ContactMessageDTO;
import com.aka.gifting.dto.QuoteRequestDTO;
import com.aka.gifting.entity.AdminUser;
import com.aka.gifting.mapper.ContactMessageMapper;
import com.aka.gifting.mapper.QuoteRequestMapper;
import com.aka.gifting.repository.*;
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
    private final CategoryRepository categoryRepository;
    private final AdminUserRepository adminUserRepository;
    private final QuoteRequestMapper quoteRequestMapper;
    private final ContactMessageMapper contactMessageMapper;

    @Override
    public DashboardStatsDTO getDashboardStats() {
        long totalProducts = productRepository.count();
        long totalProjects = projectRepository.count();
        long totalQuotes = quoteRequestRepository.count();
        long totalContactMessages = contactMessageRepository.count();
        long totalCategories = categoryRepository.count();
        long totalRegisteredUsers = adminUserRepository.count();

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

        // Fetch recent 5 users, sorted by id descending
        PageRequest recentUsersPageable = PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "id"));
        List<AdminUser> recentUsers = adminUserRepository.findAll(recentUsersPageable).getContent();
        // Clear passwords for security
        recentUsers.forEach(u -> u.setPassword(null));

        return DashboardStatsDTO.builder()
                .totalProducts(totalProducts)
                .totalProjects(totalProjects)
                .totalQuotes(totalQuotes)
                .totalContactMessages(totalContactMessages)
                .totalCategories(totalCategories)
                .totalRegisteredUsers(totalRegisteredUsers)
                .pendingQuotes(pendingQuotes)
                .pendingContactMessages(pendingContactMessages)
                .recentQuotes(recentQuotes)
                .recentInquiries(recentInquiries)
                .recentUsers(recentUsers)
                .build();
    }

    public DashboardServiceImpl(ProductRepository productRepository, ProjectRepository projectRepository, QuoteRequestRepository quoteRequestRepository, ContactMessageRepository contactMessageRepository, CategoryRepository categoryRepository, AdminUserRepository adminUserRepository, QuoteRequestMapper quoteRequestMapper, ContactMessageMapper contactMessageMapper) {
        this.productRepository = productRepository;
        this.projectRepository = projectRepository;
        this.quoteRequestRepository = quoteRequestRepository;
        this.contactMessageRepository = contactMessageRepository;
        this.categoryRepository = categoryRepository;
        this.adminUserRepository = adminUserRepository;
        this.quoteRequestMapper = quoteRequestMapper;
        this.contactMessageMapper = contactMessageMapper;
    }
}


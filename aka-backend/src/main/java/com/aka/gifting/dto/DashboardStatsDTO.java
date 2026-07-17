package com.aka.gifting.dto;

import java.util.List;
import com.aka.gifting.entity.AdminUser;

public class DashboardStatsDTO {
    private long totalProducts;
    private long totalProjects;
    private long totalQuotes;
    private long totalContactMessages;
    private long pendingQuotes;
    private long pendingContactMessages;
    private List<QuoteRequestDTO> recentQuotes;
    private List<ContactMessageDTO> recentInquiries;
    private long totalCategories;
    private long totalRegisteredUsers;
    private List<AdminUser> recentUsers;

    public DashboardStatsDTO() {
    }

    public DashboardStatsDTO(long totalProducts, long totalProjects, long totalQuotes, long totalContactMessages, long pendingQuotes, long pendingContactMessages, List<QuoteRequestDTO> recentQuotes, List<ContactMessageDTO> recentInquiries, long totalCategories, long totalRegisteredUsers, List<AdminUser> recentUsers) {
        this.totalProducts = totalProducts;
        this.totalProjects = totalProjects;
        this.totalQuotes = totalQuotes;
        this.totalContactMessages = totalContactMessages;
        this.pendingQuotes = pendingQuotes;
        this.pendingContactMessages = pendingContactMessages;
        this.recentQuotes = recentQuotes;
        this.recentInquiries = recentInquiries;
        this.totalCategories = totalCategories;
        this.totalRegisteredUsers = totalRegisteredUsers;
        this.recentUsers = recentUsers;
    }

    public long getTotalProducts() {
        return this.totalProducts;
    }

    public void setTotalProducts(long totalProducts) {
        this.totalProducts = totalProducts;
    }

    public long getTotalProjects() {
        return this.totalProjects;
    }

    public void setTotalProjects(long totalProjects) {
        this.totalProjects = totalProjects;
    }

    public long getTotalQuotes() {
        return this.totalQuotes;
    }

    public void setTotalQuotes(long totalQuotes) {
        this.totalQuotes = totalQuotes;
    }

    public long getTotalContactMessages() {
        return this.totalContactMessages;
    }

    public void setTotalContactMessages(long totalContactMessages) {
        this.totalContactMessages = totalContactMessages;
    }

    public long getPendingQuotes() {
        return this.pendingQuotes;
    }

    public void setPendingQuotes(long pendingQuotes) {
        this.pendingQuotes = pendingQuotes;
    }

    public long getPendingContactMessages() {
        return this.pendingContactMessages;
    }

    public void setPendingContactMessages(long pendingContactMessages) {
        this.pendingContactMessages = pendingContactMessages;
    }

    public List<QuoteRequestDTO> getRecentQuotes() {
        return this.recentQuotes;
    }

    public void setRecentQuotes(List<QuoteRequestDTO> recentQuotes) {
        this.recentQuotes = recentQuotes;
    }

    public List<ContactMessageDTO> getRecentInquiries() {
        return this.recentInquiries;
    }

    public void setRecentInquiries(List<ContactMessageDTO> recentInquiries) {
        this.recentInquiries = recentInquiries;
    }

    public long getTotalCategories() {
        return this.totalCategories;
    }

    public void setTotalCategories(long totalCategories) {
        this.totalCategories = totalCategories;
    }

    public long getTotalRegisteredUsers() {
        return this.totalRegisteredUsers;
    }

    public void setTotalRegisteredUsers(long totalRegisteredUsers) {
        this.totalRegisteredUsers = totalRegisteredUsers;
    }

    public List<AdminUser> getRecentUsers() {
        return this.recentUsers;
    }

    public void setRecentUsers(List<AdminUser> recentUsers) {
        this.recentUsers = recentUsers;
    }

    public static DashboardStatsDTOBuilder builder() {
        return new DashboardStatsDTOBuilder();
    }

    public static class DashboardStatsDTOBuilder {
        private long totalProducts;
        private long totalProjects;
        private long totalQuotes;
        private long totalContactMessages;
        private long pendingQuotes;
        private long pendingContactMessages;
        private List<QuoteRequestDTO> recentQuotes;
        private List<ContactMessageDTO> recentInquiries;
        private long totalCategories;
        private long totalRegisteredUsers;
        private List<AdminUser> recentUsers;

        public DashboardStatsDTOBuilder totalProducts(long totalProducts) {
            this.totalProducts = totalProducts;
            return this;
        }
        public DashboardStatsDTOBuilder totalProjects(long totalProjects) {
            this.totalProjects = totalProjects;
            return this;
        }
        public DashboardStatsDTOBuilder totalQuotes(long totalQuotes) {
            this.totalQuotes = totalQuotes;
            return this;
        }
        public DashboardStatsDTOBuilder totalContactMessages(long totalContactMessages) {
            this.totalContactMessages = totalContactMessages;
            return this;
        }
        public DashboardStatsDTOBuilder pendingQuotes(long pendingQuotes) {
            this.pendingQuotes = pendingQuotes;
            return this;
        }
        public DashboardStatsDTOBuilder pendingContactMessages(long pendingContactMessages) {
            this.pendingContactMessages = pendingContactMessages;
            return this;
        }
        public DashboardStatsDTOBuilder recentQuotes(List<QuoteRequestDTO> recentQuotes) {
            this.recentQuotes = recentQuotes;
            return this;
        }
        public DashboardStatsDTOBuilder recentInquiries(List<ContactMessageDTO> recentInquiries) {
            this.recentInquiries = recentInquiries;
            return this;
        }
        public DashboardStatsDTOBuilder totalCategories(long totalCategories) {
            this.totalCategories = totalCategories;
            return this;
        }
        public DashboardStatsDTOBuilder totalRegisteredUsers(long totalRegisteredUsers) {
            this.totalRegisteredUsers = totalRegisteredUsers;
            return this;
        }
        public DashboardStatsDTOBuilder recentUsers(List<AdminUser> recentUsers) {
            this.recentUsers = recentUsers;
            return this;
        }
        public DashboardStatsDTO build() {
            return new DashboardStatsDTO(this.totalProducts, this.totalProjects, this.totalQuotes, this.totalContactMessages, this.pendingQuotes, this.pendingContactMessages, this.recentQuotes, this.recentInquiries, this.totalCategories, this.totalRegisteredUsers, this.recentUsers);
        }
    }
}


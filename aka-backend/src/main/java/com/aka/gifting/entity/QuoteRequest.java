package com.aka.gifting.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "quote_requests")
public class QuoteRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String email;

    @Column(name = "company_name", nullable = false)
    private String companyName;

    private String phone;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "product_name")
    private String productName;

    @Column(name = "target_quantity", nullable = false)
    private Integer targetQuantity;

    @Column(name = "logo_url")
    private String logoUrl; // Cloudinary URL

    @Column(length = 3000)
    private String message;

    @Column(nullable = false)
    private String status; // "PENDING", "APPROVED", "DECLINED"

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) {
            status = "PENDING";
        }
    }


    public QuoteRequest() {
    }

    public QuoteRequest(Long id, String fullName, String email, String companyName, String phone, String projectName, String productName, Integer targetQuantity, String logoUrl, String message, String status, LocalDateTime createdAt) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.companyName = companyName;
        this.phone = phone;
        this.projectName = projectName;
        this.productName = productName;
        this.targetQuantity = targetQuantity;
        this.logoUrl = logoUrl;
        this.message = message;
        this.status = status;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return this.id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFullName() {
        return this.fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getEmail() {
        return this.email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCompanyName() {
        return this.companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getPhone() {
        return this.phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getProjectName() {
        return this.projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getProductName() {
        return this.productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Integer getTargetQuantity() {
        return this.targetQuantity;
    }

    public void setTargetQuantity(Integer targetQuantity) {
        this.targetQuantity = targetQuantity;
    }

    public String getLogoUrl() {
        return this.logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public String getMessage() {
        return this.message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getStatus() {
        return this.status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return this.createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static QuoteRequestBuilder builder() {
        return new QuoteRequestBuilder();
    }

    public static class QuoteRequestBuilder {
        private Long id;
        private String fullName;
        private String email;
        private String companyName;
        private String phone;
        private String projectName;
        private String productName;
        private Integer targetQuantity;
        private String logoUrl;
        private String message;
        private String status;
        private LocalDateTime createdAt;
        public QuoteRequestBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public QuoteRequestBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public QuoteRequestBuilder email(String email) {
            this.email = email;
            return this;
        }
        public QuoteRequestBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }
        public QuoteRequestBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }
        public QuoteRequestBuilder projectName(String projectName) {
            this.projectName = projectName;
            return this;
        }
        public QuoteRequestBuilder productName(String productName) {
            this.productName = productName;
            return this;
        }
        public QuoteRequestBuilder targetQuantity(Integer targetQuantity) {
            this.targetQuantity = targetQuantity;
            return this;
        }
        public QuoteRequestBuilder logoUrl(String logoUrl) {
            this.logoUrl = logoUrl;
            return this;
        }
        public QuoteRequestBuilder message(String message) {
            this.message = message;
            return this;
        }
        public QuoteRequestBuilder status(String status) {
            this.status = status;
            return this;
        }
        public QuoteRequestBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }
        public QuoteRequest build() {
            return new QuoteRequest(this.id, this.fullName, this.email, this.companyName, this.phone, this.projectName, this.productName, this.targetQuantity, this.logoUrl, this.message, this.status, this.createdAt);
        }
    }
}

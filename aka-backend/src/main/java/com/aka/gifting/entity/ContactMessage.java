package com.aka.gifting.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "contact_messages")
public class ContactMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String email;

    @Column(name = "company_name")
    private String companyName;

    private String phone;

    private String subject;

    @Column(nullable = false, length = 3000)
    private String message;

    @Column(nullable = false)
    private String status; // "PENDING", "REVIEWED", "COMPLETED"

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) {
            status = "PENDING";
        }
    }


    public ContactMessage() {
    }

    public ContactMessage(Long id, String fullName, String email, String companyName, String phone, String subject, String message, String status, LocalDateTime createdAt) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.companyName = companyName;
        this.phone = phone;
        this.subject = subject;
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

    public String getSubject() {
        return this.subject;
    }

    public void setSubject(String subject) {
        this.subject = subject;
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

    public static ContactMessageBuilder builder() {
        return new ContactMessageBuilder();
    }

    public static class ContactMessageBuilder {
        private Long id;
        private String fullName;
        private String email;
        private String companyName;
        private String phone;
        private String subject;
        private String message;
        private String status;
        private LocalDateTime createdAt;
        public ContactMessageBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ContactMessageBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public ContactMessageBuilder email(String email) {
            this.email = email;
            return this;
        }
        public ContactMessageBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }
        public ContactMessageBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }
        public ContactMessageBuilder subject(String subject) {
            this.subject = subject;
            return this;
        }
        public ContactMessageBuilder message(String message) {
            this.message = message;
            return this;
        }
        public ContactMessageBuilder status(String status) {
            this.status = status;
            return this;
        }
        public ContactMessageBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }
        public ContactMessage build() {
            return new ContactMessage(this.id, this.fullName, this.email, this.companyName, this.phone, this.subject, this.message, this.status, this.createdAt);
        }
    }
}

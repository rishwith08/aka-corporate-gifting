package com.aka.gifting.dto;

import java.time.LocalDateTime;

public class ContactMessageDTO {
    private Long id;
    private String fullName;
    private String email;
    private String companyName;
    private String phone;
    private String subject;
    private String message;
    private String status;
    private LocalDateTime createdAt;


    public ContactMessageDTO() {
    }

    public ContactMessageDTO(Long id, String fullName, String email, String companyName, String phone, String subject, String message, String status, LocalDateTime createdAt) {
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

    public static ContactMessageDTOBuilder builder() {
        return new ContactMessageDTOBuilder();
    }

    public static class ContactMessageDTOBuilder {
        private Long id;
        private String fullName;
        private String email;
        private String companyName;
        private String phone;
        private String subject;
        private String message;
        private String status;
        private LocalDateTime createdAt;
        public ContactMessageDTOBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ContactMessageDTOBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public ContactMessageDTOBuilder email(String email) {
            this.email = email;
            return this;
        }
        public ContactMessageDTOBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }
        public ContactMessageDTOBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }
        public ContactMessageDTOBuilder subject(String subject) {
            this.subject = subject;
            return this;
        }
        public ContactMessageDTOBuilder message(String message) {
            this.message = message;
            return this;
        }
        public ContactMessageDTOBuilder status(String status) {
            this.status = status;
            return this;
        }
        public ContactMessageDTOBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }
        public ContactMessageDTO build() {
            return new ContactMessageDTO(this.id, this.fullName, this.email, this.companyName, this.phone, this.subject, this.message, this.status, this.createdAt);
        }
    }
}

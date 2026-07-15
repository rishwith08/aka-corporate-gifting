package com.aka.gifting.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public class ContactMessageCreateDTO {

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotBlank(message = "Email address is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    private String companyName;

    private String phone;

    private String subject;

    @NotBlank(message = "Message content is required")
    private String message;


    public ContactMessageCreateDTO() {
    }

    public ContactMessageCreateDTO(String fullName, String email, String companyName, String phone, String subject, String message) {
        this.fullName = fullName;
        this.email = email;
        this.companyName = companyName;
        this.phone = phone;
        this.subject = subject;
        this.message = message;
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

    public static ContactMessageCreateDTOBuilder builder() {
        return new ContactMessageCreateDTOBuilder();
    }

    public static class ContactMessageCreateDTOBuilder {
        private String fullName;
        private String email;
        private String companyName;
        private String phone;
        private String subject;
        private String message;
        public ContactMessageCreateDTOBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public ContactMessageCreateDTOBuilder email(String email) {
            this.email = email;
            return this;
        }
        public ContactMessageCreateDTOBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }
        public ContactMessageCreateDTOBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }
        public ContactMessageCreateDTOBuilder subject(String subject) {
            this.subject = subject;
            return this;
        }
        public ContactMessageCreateDTOBuilder message(String message) {
            this.message = message;
            return this;
        }
        public ContactMessageCreateDTO build() {
            return new ContactMessageCreateDTO(this.fullName, this.email, this.companyName, this.phone, this.subject, this.message);
        }
    }
}

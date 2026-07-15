package com.aka.gifting.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class QuoteRequestCreateDTO {

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotBlank(message = "Email address is required")
    @Email(message = "Please provide a valid email address")
    private String email;

    @NotBlank(message = "Company name is required")
    private String companyName;

    private String phone;

    private String projectName;

    private String productName;

    @NotNull(message = "Target quantity is required")
    @Min(value = 1, message = "Target quantity must be at least 1")
    private Integer targetQuantity;

    private String logoUrl; // Set after uploading file to Cloudinary

    private String message;


    public QuoteRequestCreateDTO() {
    }

    public QuoteRequestCreateDTO(String fullName, String email, String companyName, String phone, String projectName, String productName, Integer targetQuantity, String logoUrl, String message) {
        this.fullName = fullName;
        this.email = email;
        this.companyName = companyName;
        this.phone = phone;
        this.projectName = projectName;
        this.productName = productName;
        this.targetQuantity = targetQuantity;
        this.logoUrl = logoUrl;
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

    public static QuoteRequestCreateDTOBuilder builder() {
        return new QuoteRequestCreateDTOBuilder();
    }

    public static class QuoteRequestCreateDTOBuilder {
        private String fullName;
        private String email;
        private String companyName;
        private String phone;
        private String projectName;
        private String productName;
        private Integer targetQuantity;
        private String logoUrl;
        private String message;
        public QuoteRequestCreateDTOBuilder fullName(String fullName) {
            this.fullName = fullName;
            return this;
        }
        public QuoteRequestCreateDTOBuilder email(String email) {
            this.email = email;
            return this;
        }
        public QuoteRequestCreateDTOBuilder companyName(String companyName) {
            this.companyName = companyName;
            return this;
        }
        public QuoteRequestCreateDTOBuilder phone(String phone) {
            this.phone = phone;
            return this;
        }
        public QuoteRequestCreateDTOBuilder projectName(String projectName) {
            this.projectName = projectName;
            return this;
        }
        public QuoteRequestCreateDTOBuilder productName(String productName) {
            this.productName = productName;
            return this;
        }
        public QuoteRequestCreateDTOBuilder targetQuantity(Integer targetQuantity) {
            this.targetQuantity = targetQuantity;
            return this;
        }
        public QuoteRequestCreateDTOBuilder logoUrl(String logoUrl) {
            this.logoUrl = logoUrl;
            return this;
        }
        public QuoteRequestCreateDTOBuilder message(String message) {
            this.message = message;
            return this;
        }
        public QuoteRequestCreateDTO build() {
            return new QuoteRequestCreateDTO(this.fullName, this.email, this.companyName, this.phone, this.projectName, this.productName, this.targetQuantity, this.logoUrl, this.message);
        }
    }
}

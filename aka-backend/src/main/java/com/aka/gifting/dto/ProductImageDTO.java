package com.aka.gifting.dto;


public class ProductImageDTO {
    private Long id;
    private String imageUrl;
    private boolean isPrimary;


    public ProductImageDTO() {
    }

    public ProductImageDTO(Long id, String imageUrl, boolean isPrimary) {
        this.id = id;
        this.imageUrl = imageUrl;
        this.isPrimary = isPrimary;
    }

    public Long getId() {
        return this.id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getImageUrl() {
        return this.imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public boolean isPrimary() {
        return this.isPrimary;
    }

    public void setIsPrimary(boolean isPrimary) {
        this.isPrimary = isPrimary;
    }

    public static ProductImageDTOBuilder builder() {
        return new ProductImageDTOBuilder();
    }

    public static class ProductImageDTOBuilder {
        private Long id;
        private String imageUrl;
        private boolean isPrimary;
        public ProductImageDTOBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProductImageDTOBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }
        public ProductImageDTOBuilder isPrimary(boolean isPrimary) {
            this.isPrimary = isPrimary;
            return this;
        }
        public ProductImageDTO build() {
            return new ProductImageDTO(this.id, this.imageUrl, this.isPrimary);
        }
    }
}

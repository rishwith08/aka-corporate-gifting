package com.aka.gifting.dto;

import java.time.LocalDateTime;
import java.util.List;

public class ProductDTO {
    private Long id;
    private String name;
    private String description;
    private Integer minimumOrder;
    private boolean customizationAvailable;
    private String materials;
    private String features;
    private Long categoryId;
    private String categoryName;
    private String categorySlug;
    private List<ProductImageDTO> images;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;


    public ProductDTO() {
    }

    public ProductDTO(Long id, String name, String description, Integer minimumOrder, boolean customizationAvailable, String materials, String features, Long categoryId, String categoryName, String categorySlug, List<ProductImageDTO> images, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.minimumOrder = minimumOrder;
        this.customizationAvailable = customizationAvailable;
        this.materials = materials;
        this.features = features;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.categorySlug = categorySlug;
        this.images = images;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return this.id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return this.name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return this.description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Integer getMinimumOrder() {
        return this.minimumOrder;
    }

    public void setMinimumOrder(Integer minimumOrder) {
        this.minimumOrder = minimumOrder;
    }

    public boolean isCustomizationAvailable() {
        return this.customizationAvailable;
    }

    public void setCustomizationAvailable(boolean customizationAvailable) {
        this.customizationAvailable = customizationAvailable;
    }

    public String getMaterials() {
        return this.materials;
    }

    public void setMaterials(String materials) {
        this.materials = materials;
    }

    public String getFeatures() {
        return this.features;
    }

    public void setFeatures(String features) {
        this.features = features;
    }

    public Long getCategoryId() {
        return this.categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public String getCategoryName() {
        return this.categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public String getCategorySlug() {
        return this.categorySlug;
    }

    public void setCategorySlug(String categorySlug) {
        this.categorySlug = categorySlug;
    }

    public List<ProductImageDTO> getImages() {
        return this.images;
    }

    public void setImages(List<ProductImageDTO> images) {
        this.images = images;
    }

    public LocalDateTime getCreatedAt() {
        return this.createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return this.updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public static ProductDTOBuilder builder() {
        return new ProductDTOBuilder();
    }

    public static class ProductDTOBuilder {
        private Long id;
        private String name;
        private String description;
        private Integer minimumOrder;
        private boolean customizationAvailable;
        private String materials;
        private String features;
        private Long categoryId;
        private String categoryName;
        private String categorySlug;
        private List<ProductImageDTO> images;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
        public ProductDTOBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProductDTOBuilder name(String name) {
            this.name = name;
            return this;
        }
        public ProductDTOBuilder description(String description) {
            this.description = description;
            return this;
        }
        public ProductDTOBuilder minimumOrder(Integer minimumOrder) {
            this.minimumOrder = minimumOrder;
            return this;
        }
        public ProductDTOBuilder customizationAvailable(boolean customizationAvailable) {
            this.customizationAvailable = customizationAvailable;
            return this;
        }
        public ProductDTOBuilder materials(String materials) {
            this.materials = materials;
            return this;
        }
        public ProductDTOBuilder features(String features) {
            this.features = features;
            return this;
        }
        public ProductDTOBuilder categoryId(Long categoryId) {
            this.categoryId = categoryId;
            return this;
        }
        public ProductDTOBuilder categoryName(String categoryName) {
            this.categoryName = categoryName;
            return this;
        }
        public ProductDTOBuilder categorySlug(String categorySlug) {
            this.categorySlug = categorySlug;
            return this;
        }
        public ProductDTOBuilder images(List<ProductImageDTO> images) {
            this.images = images;
            return this;
        }
        public ProductDTOBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }
        public ProductDTOBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }
        public ProductDTO build() {
            return new ProductDTO(this.id, this.name, this.description, this.minimumOrder, this.customizationAvailable, this.materials, this.features, this.categoryId, this.categoryName, this.categorySlug, this.images, this.createdAt, this.updatedAt);
        }
    }
}

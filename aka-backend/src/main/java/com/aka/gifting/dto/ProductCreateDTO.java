package com.aka.gifting.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class ProductCreateDTO {

    @NotBlank(message = "Product name is required")
    private String name;

    @NotBlank(message = "Product description is required")
    private String description;

    @NotNull(message = "Minimum order quantity is required")
    @Min(value = 1, message = "Minimum order quantity must be at least 1")
    private Integer minimumOrder;

    private boolean customizationAvailable;

    private String materials;

    private String features;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    private List<ProductImageDTO> images;


    public ProductCreateDTO() {
    }

    public ProductCreateDTO(String name, String description, Integer minimumOrder, boolean customizationAvailable, String materials, String features, Long categoryId, List<ProductImageDTO> images) {
        this.name = name;
        this.description = description;
        this.minimumOrder = minimumOrder;
        this.customizationAvailable = customizationAvailable;
        this.materials = materials;
        this.features = features;
        this.categoryId = categoryId;
        this.images = images;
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

    public List<ProductImageDTO> getImages() {
        return this.images;
    }

    public void setImages(List<ProductImageDTO> images) {
        this.images = images;
    }

    public static ProductCreateDTOBuilder builder() {
        return new ProductCreateDTOBuilder();
    }

    public static class ProductCreateDTOBuilder {
        private String name;
        private String description;
        private Integer minimumOrder;
        private boolean customizationAvailable;
        private String materials;
        private String features;
        private Long categoryId;
        private List<ProductImageDTO> images;
        public ProductCreateDTOBuilder name(String name) {
            this.name = name;
            return this;
        }
        public ProductCreateDTOBuilder description(String description) {
            this.description = description;
            return this;
        }
        public ProductCreateDTOBuilder minimumOrder(Integer minimumOrder) {
            this.minimumOrder = minimumOrder;
            return this;
        }
        public ProductCreateDTOBuilder customizationAvailable(boolean customizationAvailable) {
            this.customizationAvailable = customizationAvailable;
            return this;
        }
        public ProductCreateDTOBuilder materials(String materials) {
            this.materials = materials;
            return this;
        }
        public ProductCreateDTOBuilder features(String features) {
            this.features = features;
            return this;
        }
        public ProductCreateDTOBuilder categoryId(Long categoryId) {
            this.categoryId = categoryId;
            return this;
        }
        public ProductCreateDTOBuilder images(List<ProductImageDTO> images) {
            this.images = images;
            return this;
        }
        public ProductCreateDTO build() {
            return new ProductCreateDTO(this.name, this.description, this.minimumOrder, this.customizationAvailable, this.materials, this.features, this.categoryId, this.images);
        }
    }
}

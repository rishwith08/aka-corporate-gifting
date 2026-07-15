package com.aka.gifting.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(length = 2000)
    private String description;

    @Column(name = "minimum_order", nullable = false)
    private Integer minimumOrder;

    @Column(name = "customization_available", nullable = false)
    private boolean customizationAvailable;

    @Column(length = 1000)
    private String materials;

    @Column(length = 1000)
    private String features;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductImage> images = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }


    public Product() {
    }

    public Product(Long id, String name, String description, Integer minimumOrder, boolean customizationAvailable, String materials, String features, Category category, List<ProductImage> images, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.minimumOrder = minimumOrder;
        this.customizationAvailable = customizationAvailable;
        this.materials = materials;
        this.features = features;
        this.category = category;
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

    public Category getCategory() {
        return this.category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<ProductImage> getImages() {
        return this.images;
    }

    public void setImages(List<ProductImage> images) {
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

    public static ProductBuilder builder() {
        return new ProductBuilder();
    }

    public static class ProductBuilder {
        private Long id;
        private String name;
        private String description;
        private Integer minimumOrder;
        private boolean customizationAvailable;
        private String materials;
        private String features;
        private Category category;
        private List<ProductImage> images;
        private LocalDateTime createdAt;
        private LocalDateTime updatedAt;
        public ProductBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProductBuilder name(String name) {
            this.name = name;
            return this;
        }
        public ProductBuilder description(String description) {
            this.description = description;
            return this;
        }
        public ProductBuilder minimumOrder(Integer minimumOrder) {
            this.minimumOrder = minimumOrder;
            return this;
        }
        public ProductBuilder customizationAvailable(boolean customizationAvailable) {
            this.customizationAvailable = customizationAvailable;
            return this;
        }
        public ProductBuilder materials(String materials) {
            this.materials = materials;
            return this;
        }
        public ProductBuilder features(String features) {
            this.features = features;
            return this;
        }
        public ProductBuilder category(Category category) {
            this.category = category;
            return this;
        }
        public ProductBuilder images(List<ProductImage> images) {
            this.images = images;
            return this;
        }
        public ProductBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }
        public ProductBuilder updatedAt(LocalDateTime updatedAt) {
            this.updatedAt = updatedAt;
            return this;
        }
        public Product build() {
            return new Product(this.id, this.name, this.description, this.minimumOrder, this.customizationAvailable, this.materials, this.features, this.category, this.images, this.createdAt, this.updatedAt);
        }
    }
}

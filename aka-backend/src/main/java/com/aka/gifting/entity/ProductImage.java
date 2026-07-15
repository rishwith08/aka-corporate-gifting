package com.aka.gifting.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "product_images")
public class ProductImage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "image_url", nullable = false)
    private String imageUrl;

    @Column(name = "is_primary", nullable = false)
    private boolean isPrimary;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    private Product product;


    public ProductImage() {
    }

    public ProductImage(Long id, String imageUrl, boolean isPrimary, Product product) {
        this.id = id;
        this.imageUrl = imageUrl;
        this.isPrimary = isPrimary;
        this.product = product;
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

    public Product getProduct() {
        return this.product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }

    public static ProductImageBuilder builder() {
        return new ProductImageBuilder();
    }

    public static class ProductImageBuilder {
        private Long id;
        private String imageUrl;
        private boolean isPrimary;
        private Product product;
        public ProductImageBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProductImageBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }
        public ProductImageBuilder isPrimary(boolean isPrimary) {
            this.isPrimary = isPrimary;
            return this;
        }
        public ProductImageBuilder product(Product product) {
            this.product = product;
            return this;
        }
        public ProductImage build() {
            return new ProductImage(this.id, this.imageUrl, this.isPrimary, this.product);
        }
    }
}

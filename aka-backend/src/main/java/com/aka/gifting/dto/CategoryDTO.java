package com.aka.gifting.dto;

import jakarta.validation.constraints.NotBlank;

public class CategoryDTO {
    private Long id;

    @NotBlank(message = "Category name is required")
    private String name;

    private String slug;

    private String description;
    
    private String imageUrl;


    public CategoryDTO() {
    }

    public CategoryDTO(Long id, String name, String slug, String description, String imageUrl) {
        this.id = id;
        this.name = name;
        this.slug = slug;
        this.description = description;
        this.imageUrl = imageUrl;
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

    public String getSlug() {
        return this.slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getDescription() {
        return this.description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getImageUrl() {
        return this.imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public static CategoryDTOBuilder builder() {
        return new CategoryDTOBuilder();
    }

    public static class CategoryDTOBuilder {
        private Long id;
        private String name;
        private String slug;
        private String description;
        private String imageUrl;
        public CategoryDTOBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public CategoryDTOBuilder name(String name) {
            this.name = name;
            return this;
        }
        public CategoryDTOBuilder slug(String slug) {
            this.slug = slug;
            return this;
        }
        public CategoryDTOBuilder description(String description) {
            this.description = description;
            return this;
        }
        public CategoryDTOBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }
        public CategoryDTO build() {
            return new CategoryDTO(this.id, this.name, this.slug, this.description, this.imageUrl);
        }
    }
}

package com.aka.gifting.dto;


public class ProjectGalleryDTO {
    private Long id;
    private String imageUrl;


    public ProjectGalleryDTO() {
    }

    public ProjectGalleryDTO(Long id, String imageUrl) {
        this.id = id;
        this.imageUrl = imageUrl;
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

    public static ProjectGalleryDTOBuilder builder() {
        return new ProjectGalleryDTOBuilder();
    }

    public static class ProjectGalleryDTOBuilder {
        private Long id;
        private String imageUrl;
        public ProjectGalleryDTOBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProjectGalleryDTOBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }
        public ProjectGalleryDTO build() {
            return new ProjectGalleryDTO(this.id, this.imageUrl);
        }
    }
}

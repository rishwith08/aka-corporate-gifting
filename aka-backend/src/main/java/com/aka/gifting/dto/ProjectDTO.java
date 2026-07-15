package com.aka.gifting.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.List;

public class ProjectDTO {
    private Long id;

    @NotBlank(message = "Client name is required")
    private String clientName;

    @NotBlank(message = "Project title is required")
    private String title;

    @NotBlank(message = "Project description is required")
    private String description;

    @NotBlank(message = "Industry is required")
    private String industry;

    @NotNull(message = "Quantity is required")
    @Min(value = 1, message = "Quantity must be at least 1")
    private Integer quantity;

    @NotBlank(message = "Completion date is required")
    private String completionDate;

    private String coverImageUrl;

    private List<ProjectGalleryDTO> galleryImages;


    public ProjectDTO() {
    }

    public ProjectDTO(Long id, String clientName, String title, String description, String industry, Integer quantity, String completionDate, String coverImageUrl, List<ProjectGalleryDTO> galleryImages) {
        this.id = id;
        this.clientName = clientName;
        this.title = title;
        this.description = description;
        this.industry = industry;
        this.quantity = quantity;
        this.completionDate = completionDate;
        this.coverImageUrl = coverImageUrl;
        this.galleryImages = galleryImages;
    }

    public Long getId() {
        return this.id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getClientName() {
        return this.clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public String getTitle() {
        return this.title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return this.description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getIndustry() {
        return this.industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public Integer getQuantity() {
        return this.quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getCompletionDate() {
        return this.completionDate;
    }

    public void setCompletionDate(String completionDate) {
        this.completionDate = completionDate;
    }

    public String getCoverImageUrl() {
        return this.coverImageUrl;
    }

    public void setCoverImageUrl(String coverImageUrl) {
        this.coverImageUrl = coverImageUrl;
    }

    public List<ProjectGalleryDTO> getGalleryImages() {
        return this.galleryImages;
    }

    public void setGalleryImages(List<ProjectGalleryDTO> galleryImages) {
        this.galleryImages = galleryImages;
    }

    public static ProjectDTOBuilder builder() {
        return new ProjectDTOBuilder();
    }

    public static class ProjectDTOBuilder {
        private Long id;
        private String clientName;
        private String title;
        private String description;
        private String industry;
        private Integer quantity;
        private String completionDate;
        private String coverImageUrl;
        private List<ProjectGalleryDTO> galleryImages;
        public ProjectDTOBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProjectDTOBuilder clientName(String clientName) {
            this.clientName = clientName;
            return this;
        }
        public ProjectDTOBuilder title(String title) {
            this.title = title;
            return this;
        }
        public ProjectDTOBuilder description(String description) {
            this.description = description;
            return this;
        }
        public ProjectDTOBuilder industry(String industry) {
            this.industry = industry;
            return this;
        }
        public ProjectDTOBuilder quantity(Integer quantity) {
            this.quantity = quantity;
            return this;
        }
        public ProjectDTOBuilder completionDate(String completionDate) {
            this.completionDate = completionDate;
            return this;
        }
        public ProjectDTOBuilder coverImageUrl(String coverImageUrl) {
            this.coverImageUrl = coverImageUrl;
            return this;
        }
        public ProjectDTOBuilder galleryImages(List<ProjectGalleryDTO> galleryImages) {
            this.galleryImages = galleryImages;
            return this;
        }
        public ProjectDTO build() {
            return new ProjectDTO(this.id, this.clientName, this.title, this.description, this.industry, this.quantity, this.completionDate, this.coverImageUrl, this.galleryImages);
        }
    }
}

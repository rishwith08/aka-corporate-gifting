package com.aka.gifting.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "client_name", nullable = false)
    private String clientName;

    @Column(nullable = false)
    private String title;

    @Column(length = 2000)
    private String description;

    @Column(nullable = false)
    private String industry;

    @Column(nullable = false)
    private Integer quantity;

    @Column(name = "completion_date", nullable = false)
    private String completionDate; // e.g. "Q4 2025" or "December 2025"

    @Column(name = "cover_image_url")
    private String coverImageUrl;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProjectGallery> galleryImages = new ArrayList<>();

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }


    public Project() {
    }

    public Project(Long id, String clientName, String title, String description, String industry, Integer quantity, String completionDate, String coverImageUrl, List<ProjectGallery> galleryImages, LocalDateTime createdAt) {
        this.id = id;
        this.clientName = clientName;
        this.title = title;
        this.description = description;
        this.industry = industry;
        this.quantity = quantity;
        this.completionDate = completionDate;
        this.coverImageUrl = coverImageUrl;
        this.galleryImages = galleryImages;
        this.createdAt = createdAt;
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

    public List<ProjectGallery> getGalleryImages() {
        return this.galleryImages;
    }

    public void setGalleryImages(List<ProjectGallery> galleryImages) {
        this.galleryImages = galleryImages;
    }

    public LocalDateTime getCreatedAt() {
        return this.createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public static ProjectBuilder builder() {
        return new ProjectBuilder();
    }

    public static class ProjectBuilder {
        private Long id;
        private String clientName;
        private String title;
        private String description;
        private String industry;
        private Integer quantity;
        private String completionDate;
        private String coverImageUrl;
        private List<ProjectGallery> galleryImages;
        private LocalDateTime createdAt;
        public ProjectBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProjectBuilder clientName(String clientName) {
            this.clientName = clientName;
            return this;
        }
        public ProjectBuilder title(String title) {
            this.title = title;
            return this;
        }
        public ProjectBuilder description(String description) {
            this.description = description;
            return this;
        }
        public ProjectBuilder industry(String industry) {
            this.industry = industry;
            return this;
        }
        public ProjectBuilder quantity(Integer quantity) {
            this.quantity = quantity;
            return this;
        }
        public ProjectBuilder completionDate(String completionDate) {
            this.completionDate = completionDate;
            return this;
        }
        public ProjectBuilder coverImageUrl(String coverImageUrl) {
            this.coverImageUrl = coverImageUrl;
            return this;
        }
        public ProjectBuilder galleryImages(List<ProjectGallery> galleryImages) {
            this.galleryImages = galleryImages;
            return this;
        }
        public ProjectBuilder createdAt(LocalDateTime createdAt) {
            this.createdAt = createdAt;
            return this;
        }
        public Project build() {
            return new Project(this.id, this.clientName, this.title, this.description, this.industry, this.quantity, this.completionDate, this.coverImageUrl, this.galleryImages, this.createdAt);
        }
    }
}

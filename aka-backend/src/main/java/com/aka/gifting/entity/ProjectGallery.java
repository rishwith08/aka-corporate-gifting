package com.aka.gifting.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "project_gallery")
public class ProjectGallery {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "image_url", nullable = false)
    private String imageUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;


    public ProjectGallery() {
    }

    public ProjectGallery(Long id, String imageUrl, Project project) {
        this.id = id;
        this.imageUrl = imageUrl;
        this.project = project;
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

    public Project getProject() {
        return this.project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    public static ProjectGalleryBuilder builder() {
        return new ProjectGalleryBuilder();
    }

    public static class ProjectGalleryBuilder {
        private Long id;
        private String imageUrl;
        private Project project;
        public ProjectGalleryBuilder id(Long id) {
            this.id = id;
            return this;
        }
        public ProjectGalleryBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }
        public ProjectGalleryBuilder project(Project project) {
            this.project = project;
            return this;
        }
        public ProjectGallery build() {
            return new ProjectGallery(this.id, this.imageUrl, this.project);
        }
    }
}

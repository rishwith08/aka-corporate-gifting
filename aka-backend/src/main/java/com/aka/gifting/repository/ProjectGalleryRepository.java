package com.aka.gifting.repository;

import com.aka.gifting.entity.ProjectGallery;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProjectGalleryRepository extends JpaRepository<ProjectGallery, Long> {
    List<ProjectGallery> findByProjectId(Long projectId);
}

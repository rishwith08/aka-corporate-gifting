package com.aka.gifting.mapper;

import com.aka.gifting.dto.ProjectDTO;
import com.aka.gifting.dto.ProjectGalleryDTO;
import com.aka.gifting.entity.Project;
import org.springframework.stereotype.Component;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class ProjectMapper {

    public ProjectDTO toDTO(Project project) {
        if (project == null) {
            return null;
        }

        List<ProjectGalleryDTO> galleryDTOs = Collections.emptyList();
        if (project.getGalleryImages() != null) {
            galleryDTOs = project.getGalleryImages().stream()
                    .map(img -> ProjectGalleryDTO.builder()
                            .id(img.getId())
                            .imageUrl(img.getImageUrl())
                            .build())
                    .collect(Collectors.toList());
        }

        return ProjectDTO.builder()
                .id(project.getId())
                .clientName(project.getClientName())
                .title(project.getTitle())
                .description(project.getDescription())
                .industry(project.getIndustry())
                .quantity(project.getQuantity())
                .completionDate(project.getCompletionDate())
                .coverImageUrl(project.getCoverImageUrl())
                .galleryImages(galleryDTOs)
                .build();
    }

    public Project toEntity(ProjectDTO dto) {
        if (dto == null) {
            return null;
        }

        return Project.builder()
                .id(dto.getId())
                .clientName(dto.getClientName())
                .title(dto.getTitle())
                .description(dto.getDescription())
                .industry(dto.getIndustry())
                .quantity(dto.getQuantity())
                .completionDate(dto.getCompletionDate())
                .coverImageUrl(dto.getCoverImageUrl())
                .build();
    }
}

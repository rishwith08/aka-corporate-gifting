package com.aka.gifting.service.impl;

import com.aka.gifting.dto.ProjectDTO;
import com.aka.gifting.entity.Project;
import com.aka.gifting.entity.ProjectGallery;
import com.aka.gifting.exception.ResourceNotFoundException;
import com.aka.gifting.mapper.ProjectMapper;
import com.aka.gifting.repository.ProjectRepository;
import com.aka.gifting.service.ProjectService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;

@Service
@Transactional
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final ProjectMapper projectMapper;

    @Override
    @Transactional(readOnly = true)
    public Page<ProjectDTO> getProjects(String industry, String searchTerm, Pageable pageable) {
        String ind = (industry == null || industry.trim().isEmpty() || industry.equalsIgnoreCase("all")) ? null : industry;
        String term = (searchTerm == null || searchTerm.trim().isEmpty()) ? null : searchTerm;

        Page<Project> projectPage = projectRepository.findByIndustryAndSearch(ind, term, pageable);
        return projectPage.map(projectMapper::toDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public ProjectDTO getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        return projectMapper.toDTO(project);
    }

    @Override
    public ProjectDTO createProject(ProjectDTO projectDTO) {
        Project project = projectMapper.toEntity(projectDTO);

        if (projectDTO.getGalleryImages() != null && !projectDTO.getGalleryImages().isEmpty()) {
            project.setGalleryImages(new ArrayList<>());
            for (var gallDto : projectDTO.getGalleryImages()) {
                ProjectGallery galleryItem = ProjectGallery.builder()
                        .imageUrl(gallDto.getImageUrl())
                        .project(project)
                        .build();
                project.getGalleryImages().add(galleryItem);
            }
        }

        Project savedProject = projectRepository.save(project);
        return projectMapper.toDTO(savedProject);
    }

    @Override
    public ProjectDTO updateProject(Long id, ProjectDTO projectDTO) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));

        project.setClientName(projectDTO.getClientName());
        project.setTitle(projectDTO.getTitle());
        project.setDescription(projectDTO.getDescription());
        project.setIndustry(projectDTO.getIndustry());
        project.setQuantity(projectDTO.getQuantity());
        project.setCompletionDate(projectDTO.getCompletionDate());
        project.setCoverImageUrl(projectDTO.getCoverImageUrl());

        // Clear existing and replace
        project.getGalleryImages().clear();
        if (projectDTO.getGalleryImages() != null && !projectDTO.getGalleryImages().isEmpty()) {
            for (var gallDto : projectDTO.getGalleryImages()) {
                ProjectGallery galleryItem = ProjectGallery.builder()
                        .imageUrl(gallDto.getImageUrl())
                        .project(project)
                        .build();
                project.getGalleryImages().add(galleryItem);
            }
        }

        Project updatedProject = projectRepository.save(project);
        return projectMapper.toDTO(updatedProject);
    }

    @Override
    public void deleteProject(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found with id: " + id));
        projectRepository.delete(project);
    }


    public ProjectServiceImpl(ProjectRepository projectRepository, ProjectMapper projectMapper) {
        this.projectRepository = projectRepository;
        this.projectMapper = projectMapper;
    }
}

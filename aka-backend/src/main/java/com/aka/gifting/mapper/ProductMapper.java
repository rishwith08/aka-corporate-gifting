package com.aka.gifting.mapper;

import com.aka.gifting.dto.ProductDTO;
import com.aka.gifting.dto.ProductImageDTO;
import com.aka.gifting.entity.Product;
import com.aka.gifting.entity.ProductImage;
import org.springframework.stereotype.Component;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class ProductMapper {

    public ProductDTO toDTO(Product product) {
        if (product == null) {
            return null;
        }

        List<ProductImageDTO> imgDTOs = Collections.emptyList();
        if (product.getImages() != null) {
            imgDTOs = product.getImages().stream()
                    .map(img -> ProductImageDTO.builder()
                            .id(img.getId())
                            .imageUrl(img.getImageUrl())
                            .isPrimary(img.isPrimary())
                            .build())
                    .collect(Collectors.toList());
        }

        return ProductDTO.builder()
                .id(product.getId())
                .name(product.getName())
                .description(product.getDescription())
                .minimumOrder(product.getMinimumOrder())
                .customizationAvailable(product.isCustomizationAvailable())
                .materials(product.getMaterials())
                .features(product.getFeatures())
                .categoryId(product.getCategory() != null ? product.getCategory().getId() : null)
                .categoryName(product.getCategory() != null ? product.getCategory().getName() : null)
                .categorySlug(product.getCategory() != null ? product.getCategory().getSlug() : null)
                .images(imgDTOs)
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }
}

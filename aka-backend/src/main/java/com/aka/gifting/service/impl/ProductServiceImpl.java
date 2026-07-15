package com.aka.gifting.service.impl;

import com.aka.gifting.dto.ProductCreateDTO;
import com.aka.gifting.dto.ProductDTO;
import com.aka.gifting.entity.Category;
import com.aka.gifting.entity.Product;
import com.aka.gifting.entity.ProductImage;
import com.aka.gifting.exception.ResourceNotFoundException;
import com.aka.gifting.mapper.ProductMapper;
import com.aka.gifting.repository.CategoryRepository;
import com.aka.gifting.repository.ProductRepository;
import com.aka.gifting.service.ProductService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.stream.Collectors;

@Service
@Transactional
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductMapper productMapper;

    @Override
    @Transactional(readOnly = true)
    public Page<ProductDTO> getProducts(String categorySlug, String searchTerm, Pageable pageable) {
        // Adjust for "all" or empty categories
        String slug = (categorySlug == null || categorySlug.trim().isEmpty() || categorySlug.equalsIgnoreCase("all")) ? null : categorySlug;
        String term = (searchTerm == null || searchTerm.trim().isEmpty()) ? null : searchTerm;

        Page<Product> productPage = productRepository.findByCategoryAndSearch(slug, term, pageable);
        return productPage.map(productMapper::toDTO);
    }

    @Override
    @Transactional(readOnly = true)
    public ProductDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return productMapper.toDTO(product);
    }

    @Override
    public ProductDTO createProduct(ProductCreateDTO productCreateDTO) {
        Category category = categoryRepository.findById(productCreateDTO.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + productCreateDTO.getCategoryId()));

        Product product = Product.builder()
                .name(productCreateDTO.getName())
                .description(productCreateDTO.getDescription())
                .minimumOrder(productCreateDTO.getMinimumOrder())
                .customizationAvailable(productCreateDTO.isCustomizationAvailable())
                .materials(productCreateDTO.getMaterials())
                .features(productCreateDTO.getFeatures())
                .category(category)
                .build();

        if (productCreateDTO.getImages() != null && !productCreateDTO.getImages().isEmpty()) {
            product.setImages(new ArrayList<>());
            for (var imgDto : productCreateDTO.getImages()) {
                ProductImage productImage = ProductImage.builder()
                        .imageUrl(imgDto.getImageUrl())
                        .isPrimary(imgDto.isPrimary())
                        .product(product)
                        .build();
                product.getImages().add(productImage);
            }
        }

        Product savedProduct = productRepository.save(product);
        return productMapper.toDTO(savedProduct);
    }

    @Override
    public ProductDTO updateProduct(Long id, ProductCreateDTO productCreateDTO) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        Category category = categoryRepository.findById(productCreateDTO.getCategoryId())
                .orElseThrow(() -> new ResourceNotFoundException("Category not found with id: " + productCreateDTO.getCategoryId()));

        product.setName(productCreateDTO.getName());
        product.setDescription(productCreateDTO.getDescription());
        product.setMinimumOrder(productCreateDTO.getMinimumOrder());
        product.setCustomizationAvailable(productCreateDTO.isCustomizationAvailable());
        product.setMaterials(productCreateDTO.getMaterials());
        product.setFeatures(productCreateDTO.getFeatures());
        product.setCategory(category);

        // Clear existing and replace with updated image list
        product.getImages().clear();
        if (productCreateDTO.getImages() != null && !productCreateDTO.getImages().isEmpty()) {
            for (var imgDto : productCreateDTO.getImages()) {
                ProductImage productImage = ProductImage.builder()
                        .imageUrl(imgDto.getImageUrl())
                        .isPrimary(imgDto.isPrimary())
                        .product(product)
                        .build();
                product.getImages().add(productImage);
            }
        }

        Product updatedProduct = productRepository.save(product);
        return productMapper.toDTO(updatedProduct);
    }

    @Override
    public void deleteProduct(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        productRepository.delete(product);
    }


    public ProductServiceImpl(ProductRepository productRepository, CategoryRepository categoryRepository, ProductMapper productMapper) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.productMapper = productMapper;
    }
}

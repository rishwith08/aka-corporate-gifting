package com.aka.gifting.service;

import com.aka.gifting.dto.ProductCreateDTO;
import com.aka.gifting.dto.ProductDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductService {
    Page<ProductDTO> getProducts(String categorySlug, String searchTerm, Pageable pageable);
    ProductDTO getProductById(Long id);
    ProductDTO createProduct(ProductCreateDTO productCreateDTO);
    ProductDTO updateProduct(Long id, ProductCreateDTO productCreateDTO);
    void deleteProduct(Long id);
}

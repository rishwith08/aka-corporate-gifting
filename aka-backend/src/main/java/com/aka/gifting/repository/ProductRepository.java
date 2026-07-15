package com.aka.gifting.repository;

import com.aka.gifting.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    @Query("SELECT p FROM Product p WHERE " +
           "(:categorySlug IS NULL OR p.category.slug = :categorySlug) AND " +
           "(:searchTerm IS NULL OR " +
           "LOWER(p.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.description) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.materials) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(p.features) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    Page<Product> findByCategoryAndSearch(
        @Param("categorySlug") String categorySlug,
        @Param("searchTerm") String searchTerm,
        Pageable pageable
    );

    List<Product> findByCategoryId(Long categoryId);
}

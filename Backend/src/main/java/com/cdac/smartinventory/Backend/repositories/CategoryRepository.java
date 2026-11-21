package com.cdac.smartinventory.Backend.repositories;

import com.cdac.smartinventory.Backend.models.Category;
import com.cdac.smartinventory.Backend.models.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {



}

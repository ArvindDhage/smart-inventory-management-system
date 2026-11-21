package com.cdac.smartinventory.Backend.repositories;

import com.cdac.smartinventory.Backend.models.Category;
import com.cdac.smartinventory.Backend.models.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {



}

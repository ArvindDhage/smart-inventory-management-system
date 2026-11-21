package com.cdac.smartinventory.Backend.repositories;

import com.cdac.smartinventory.Backend.models.Category;
import com.cdac.smartinventory.Backend.models.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface TransactionRepository extends JpaRepository<Transaction, Long> , JpaSpecificationExecutor<Transaction> {




}

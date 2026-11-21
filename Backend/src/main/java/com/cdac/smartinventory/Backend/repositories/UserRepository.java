package com.cdac.smartinventory.Backend.repositories;

import com.cdac.smartinventory.Backend.models.Product;
import com.cdac.smartinventory.Backend.models.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);



}

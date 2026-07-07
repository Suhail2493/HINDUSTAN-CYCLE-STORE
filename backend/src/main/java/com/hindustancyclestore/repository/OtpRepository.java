package com.hindustancyclestore.repository;

import com.hindustancyclestore.model.OtpDetails;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface OtpRepository extends JpaRepository<OtpDetails, Long> {
    Optional<OtpDetails> findByEmail(String email);

    @org.springframework.transaction.annotation.Transactional
    void deleteByEmail(String email);
}

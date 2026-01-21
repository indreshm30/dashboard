package com.example.intern_work.repo;

import com.example.intern_work.entity.CompanyPerformance;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyPerformanceRepository extends JpaRepository<CompanyPerformance, String> {
}

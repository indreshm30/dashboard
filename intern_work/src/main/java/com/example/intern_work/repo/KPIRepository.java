package com.example.intern_work.repo;

import com.example.intern_work.entity.KPI;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface KPIRepository extends JpaRepository<KPI, Integer> {
    List<KPI> findByEmpId(Integer empId);
    Optional<KPI> findByEmpIdAndQuarterAndKpiName(Integer empId, String quarter, String kpiName);
}

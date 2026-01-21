package com.example.intern_work.service;

import com.example.intern_work.entity.CompanyPerformance;
import com.example.intern_work.repo.CompanyPerformanceRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CompanyPerformanceService {

    private final CompanyPerformanceRepository repo;

    public CompanyPerformanceService(CompanyPerformanceRepository repo) {
        this.repo = repo;
    }

    public CompanyPerformance create(CompanyPerformance body) {
        if (body.getQuarter() == null || body.getQuarter().isBlank()) {
            throw new IllegalArgumentException("Quarter cannot be null/blank");
        }

        try {
            return repo.save(body); 
        } catch (DataIntegrityViolationException e) {
            throw new IllegalStateException("Quarter already exists: " + body.getQuarter(), e);
        }
    }

    public List<CompanyPerformance> getAll() {
        return repo.findAll();
    }

    public CompanyPerformance getByQuarter(String quarter) {
        return repo.findById(quarter)
                .orElseThrow(() -> new IllegalArgumentException("Not found for quarter: " + quarter));
    }
}

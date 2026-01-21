package com.example.intern_work.controller;

import com.example.intern_work.entity.CompanyPerformance;
import com.example.intern_work.service.CompanyPerformanceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/company-performance")
public class CompanyPerformanceController {

    private final CompanyPerformanceService service;

    public CompanyPerformanceController(CompanyPerformanceService service) {
        this.service = service;
    }

    // POST /api/company-performance
    @PostMapping
    public ResponseEntity<CompanyPerformance> create(@RequestBody CompanyPerformance body) {
        CompanyPerformance saved = service.create(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // GET /api/company-performance
    @GetMapping
    public ResponseEntity<List<CompanyPerformance>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    // GET /api/company-performance/{quarter}
    @GetMapping("/{quarter}")
    public ResponseEntity<CompanyPerformance> getByQuarter(@PathVariable String quarter) {
        return ResponseEntity.ok(service.getByQuarter(quarter));
    }

    // Minimal error responses
    @ExceptionHandler({IllegalArgumentException.class, IllegalStateException.class})
    public ResponseEntity<String> handle(RuntimeException ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(ex.getMessage());
    }
}

package com.example.intern_work.controller;

import com.example.intern_work.entity.Revenue;
import com.example.intern_work.service.RevenueService;
import com.example.intern_work.repo.RevenueRepository;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/revenue")
public class RevenueController {

    private final RevenueService service;
    private final RevenueRepository repo;

    public RevenueController(RevenueService service, RevenueRepository repo) {
        this.service = service;
        this.repo = repo;
    }

    @GetMapping
    public List<Revenue> getAll() {
        return service.getAll();
    }

    @PostMapping
    public Revenue create(@RequestBody Revenue revenue) {
        return service.create(revenue);
    }

    @GetMapping("/department")
public List<Map<String, Object>> byDepartmentAllTime() {
  return repo.revenueByDepartmentAllTime().stream().map(row -> {
    Map<String, Object> m = new LinkedHashMap<>();
    m.put("deptId", row[0]);
    m.put("deptName", row[1]);
    m.put("totalRevenue", row[2]);
    return m;
  }).toList();
}


  @GetMapping("/by-month")
public List<Map<String, Object>> byMonthAllTime() {
  return repo.revenueByMonthAllTime().stream().map(row -> {
    Map<String, Object> m = new LinkedHashMap<>();
    m.put("month", row[0].toString()); // YYYY-MM-01
    m.put("totalRevenue", row[1]);
    return m;
  }).toList();
}

  @GetMapping("/{managerId}")
  public Map<String, Object> getRevenueByManager(@PathVariable Integer managerId) {
    return service.getRevenueByManagerId(managerId);
  }

}

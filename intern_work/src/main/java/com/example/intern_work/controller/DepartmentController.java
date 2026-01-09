package com.example.intern_work.controller;

import com.example.intern_work.entity.Department;
import com.example.intern_work.service.DepartmentService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
public class DepartmentController {

  private final DepartmentService service;

  public DepartmentController(DepartmentService service) {
    this.service = service;
  }

  @GetMapping
  public List<Department> getAll() {
    return service.getAll();
  }

  @GetMapping("/{id}")
  public Department getById(@PathVariable Integer id) {
    return service.getById(id);
  }

  @PostMapping
  public Department create(@RequestBody Department d) {
    return service.create(d);
  }
}

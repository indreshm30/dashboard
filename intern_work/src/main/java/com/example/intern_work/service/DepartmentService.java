package com.example.intern_work.service;

import com.example.intern_work.entity.Department;
import com.example.intern_work.exception.ResourceNotFoundException;
import com.example.intern_work.repo.DepartmentRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DepartmentService {

  private final DepartmentRepository repo;

  public DepartmentService(DepartmentRepository repo) {
    this.repo = repo;
  }

  public List<Department> getAll() {
    return repo.findAll();
  }

  public Department getById(Integer id) {
    return repo.findById(id).orElseThrow(() ->
        new ResourceNotFoundException("Department not found: " + id));
  }

  public Department create(Department d) {
    return repo.save(d);
  }
}

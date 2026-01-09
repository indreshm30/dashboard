package com.example.intern_work.controller;

import com.example.intern_work.entity.Project;
import com.example.intern_work.service.ProjectService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

  private final ProjectService service;

  public ProjectController(ProjectService service) {
    this.service = service;
  }

  @GetMapping
  public List<Project> getAll() {
    return service.getAll();
  }

  @GetMapping("/{id}")
  public Project getById(@PathVariable Integer id) {
    return service.getById(id);
  }

  @PostMapping
  public Project create(@RequestBody Project p) {
    return service.create(p);
  }
}

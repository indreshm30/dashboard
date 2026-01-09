package com.example.intern_work.service;

import com.example.intern_work.entity.Project;
import com.example.intern_work.exception.ResourceNotFoundException;
import com.example.intern_work.repo.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

  private final ProjectRepository repo;

  public ProjectService(ProjectRepository repo) {
    this.repo = repo;
  }

  public List<Project> getAll() {
    return repo.findAll();
  }

  public Project getById(Integer id) {
    return repo.findById(id).orElseThrow(() ->
        new ResourceNotFoundException("Project not found: " + id));
  }

  public Project create(Project p) {
    return repo.save(p);
  }
}

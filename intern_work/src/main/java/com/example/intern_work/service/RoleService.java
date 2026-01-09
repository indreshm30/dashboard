package com.example.intern_work.service;

import com.example.intern_work.entity.Role;
import com.example.intern_work.exception.ResourceNotFoundException;
import com.example.intern_work.repo.RoleRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RoleService {

  private final RoleRepository repo;

  public RoleService(RoleRepository repo) {
    this.repo = repo;
  }

  public List<Role> getAll() {
    return repo.findAll();
  }

  public Role getById(Integer id) {
    return repo.findById(id).orElseThrow(() ->
        new ResourceNotFoundException("Role not found: " + id));
  }

  public Role create(Role r) {
    return repo.save(r);
  }
}

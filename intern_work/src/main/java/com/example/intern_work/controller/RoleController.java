package com.example.intern_work.controller;

import com.example.intern_work.entity.Role;
import com.example.intern_work.service.RoleService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/roles")
public class RoleController {

  private final RoleService service;

  public RoleController(RoleService service) {
    this.service = service;
  }

  @GetMapping
  public List<Role> getAll() {
    return service.getAll();
  }

  @GetMapping("/{id}")
  public Role getById(@PathVariable Integer id) {
    return service.getById(id);
  }

  @PostMapping
  public Role create(@RequestBody Role r) {
    return service.create(r);
  }
}

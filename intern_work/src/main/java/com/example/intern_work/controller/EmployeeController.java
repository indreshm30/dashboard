package com.example.intern_work.controller;

import com.example.intern_work.entity.Employee;
import com.example.intern_work.service.EmployeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {

  private final EmployeeService service;

  public EmployeeController(EmployeeService service) {
    this.service = service;
  }

  @GetMapping
  public List<Employee> getAll() {
    return service.getAll();
  }

  @GetMapping("/{id}")
  public Employee getById(@PathVariable Integer id) {
    return service.getById(id);
  }
  
  @GetMapping("/name/{id}")
  public String getName(@PathVariable Integer id){
    return service.getName(id);
  }

  @PostMapping
  public Employee create(@RequestBody Employee e) {
    return service.create(e);
  }

  @PostMapping("/bulk")
  public ResponseEntity<List<Employee>> createEmployees(@RequestBody List<Employee> employees) {
    List<Employee> saved = service.createEmployees(employees);
    return ResponseEntity.ok(saved);
  }

  @PutMapping("/{id}")
  public ResponseEntity<Employee> update(@PathVariable Integer id, @RequestBody Employee e) {
    Employee updated = service.update(id, e);
    return ResponseEntity.ok(updated);
  }

  @DeleteMapping("/{id}")
  public ResponseEntity<Void> delete(@PathVariable Integer id) {
    service.delete(id);
    return ResponseEntity.noContent().build();
  }
}

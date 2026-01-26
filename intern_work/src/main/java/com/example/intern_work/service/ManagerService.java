package com.example.intern_work.service;

import org.springframework.stereotype.Service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import com.example.intern_work.repo.*;
import com.example.intern_work.entity.*;
import com.example.intern_work.exception.ResourceNotFoundException;


@Service
public class ManagerService {

  private final ManagerRepository managerRepository;
  private final PasswordEncoder passwordEncoder;
  private final EmployeeRepository employeeRepository;

  public ManagerService(ManagerRepository managerRepository, PasswordEncoder passwordEncoder,EmployeeRepository employeeRepository) {
    this.managerRepository = managerRepository;
    this.passwordEncoder = passwordEncoder;
    this.employeeRepository=employeeRepository;
  }
  
  public List<Manager> getAll() {
    return managerRepository.findAll();
  }
  
  public Manager getById(Integer id) {
    return managerRepository.findById(id).orElseThrow(() ->
        new ResourceNotFoundException("Manager not found: " + id));
  }
 
  public Manager createManager(Manager m) {
    // take raw password from transient field
    if (m.getPassword() == null || m.getPassword().isBlank()) {
      throw new RuntimeException("password is required");
    }

  
    m.setPassword_hash(passwordEncoder.encode(m.getPassword()));

    
    m.setPassword(null);

    return managerRepository.save(m);
  }
  
  public List<Employee> getEmployee(Integer managerId){
    List<Employee> employeesUnderManager = employeeRepository.findByManagerManagerId(managerId);
    employeesUnderManager.removeIf(e -> e.getEmpId() != null && e.getEmpId().equals(managerId));
    return employeesUnderManager;
  }
}

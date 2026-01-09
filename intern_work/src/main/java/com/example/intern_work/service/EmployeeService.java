package com.example.intern_work.service;

import com.example.intern_work.entity.*;
import com.example.intern_work.exception.ResourceNotFoundException;
import com.example.intern_work.repo.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {

  private final ManagerRepository managerRepo;
  private final EmployeeRepository employeeRepo;
  private final DepartmentRepository departmentRepo;
  private final ProjectRepository projectRepo;

  public EmployeeService(EmployeeRepository employeeRepo,
      DepartmentRepository departmentRepo,
      ProjectRepository projectRepo,
      ManagerRepository managerRepo) {
    this.employeeRepo = employeeRepo;
    this.departmentRepo = departmentRepo;
    this.projectRepo = projectRepo;
    this.managerRepo = managerRepo;
  }

  public List<Employee> getAll() {
    return employeeRepo.findAll();
  }

  public Employee getById(Integer id) {
    return employeeRepo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Employee not found: " + id));
  }

  public Employee create(Employee e) {

    if (e.getDepartment() == null || e.getDepartment().getDeptId() == null) {
      throw new IllegalArgumentException("Department ID required: department.deptId");
    }
    if (e.getProject() == null || e.getProject().getProjectId() == null) {
      throw new IllegalArgumentException("Project ID required: project.projectId");
    }
    if (e.getManager() == null || e.getManager().getManagerId() == null) {
      throw new IllegalArgumentException("Manager ID required: manager.managerId");
    }

    Manager mgr = managerRepo.findById(e.getManager().getManagerId())
        .orElseThrow(() -> new ResourceNotFoundException(
            "Manager not found: " + e.getManager().getManagerId()));

    e.setManager(mgr);

    Department dept = departmentRepo.findById(e.getDepartment().getDeptId())
        .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + e.getDepartment().getDeptId()));

    Project proj = projectRepo.findById(e.getProject().getProjectId())
        .orElseThrow(() -> new ResourceNotFoundException("Project not found: " + e.getProject().getProjectId()));

    e.setDepartment(dept);
    e.setProject(proj);

    return employeeRepo.save(e);
  }
}

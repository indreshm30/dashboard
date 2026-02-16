package com.example.intern_work.service;

import com.example.intern_work.entity.*;
import com.example.intern_work.exception.ResourceNotFoundException;
import com.example.intern_work.repo.*;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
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

  // Bulk create: reuse create(e) so validations + FK lookups are applied
  public List<Employee> createEmployees(List<Employee> employees) {
    List<Employee> saved = new ArrayList<>();
    for (Employee e : employees) {
      saved.add(create(e));
    }
    return saved;
  }

  public Employee getById(Integer id) {
    return employeeRepo.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Employee not found: " + id));
  }
  
  public String getName(Integer id) {
  return employeeRepo.findById(id)
      .map(Employee::getEmpName)
      .orElseThrow(() -> new RuntimeException("Employee not found: " + id));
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

    Department dept = departmentRepo.findById(e.getDepartment().getDeptId())
        .orElseThrow(() -> new ResourceNotFoundException(
            "Department not found: " + e.getDepartment().getDeptId()));

    Project proj = projectRepo.findById(e.getProject().getProjectId())
        .orElseThrow(() -> new ResourceNotFoundException(
            "Project not found: " + e.getProject().getProjectId()));

    e.setManager(mgr);
    e.setDepartment(dept);
    e.setProject(proj);

    return employeeRepo.save(e);
  }

  public Employee update(Integer id, Employee e) {
    Employee existing = employeeRepo.findById(id)
        .orElseThrow(() -> new ResourceNotFoundException("Employee not found: " + id));

    // Update only if provided
    if (e.getEmpName() != null) existing.setEmpName(e.getEmpName());
    if (e.getGrade() != null) existing.setGrade(e.getGrade());
    if (e.getEmploymentType() != null) existing.setEmploymentType(e.getEmploymentType());
    if (e.getBaseCtc() != null) existing.setBaseCtc(e.getBaseCtc());
    if (e.getFixedPay() != null) existing.setFixedPay(e.getFixedPay());
    if (e.getVariablePay() != null) existing.setVariablePay(e.getVariablePay());
    if (e.getEmpStatus() != null) existing.setEmpStatus(e.getEmpStatus());
    if (e.getEmail() != null) existing.setEmail(e.getEmail());
    if (e.getPhone() != null) existing.setPhone(e.getPhone());
    if (e.getLocation() != null) existing.setLocation(e.getLocation());

    // Update foreign keys if provided
    if (e.getDepartment() != null && e.getDepartment().getDeptId() != null) {
      Department dept = departmentRepo.findById(e.getDepartment().getDeptId())
          .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + e.getDepartment().getDeptId()));
      existing.setDepartment(dept);
    }

    if (e.getProject() != null && e.getProject().getProjectId() != null) {
      Project proj = projectRepo.findById(e.getProject().getProjectId())
          .orElseThrow(() -> new ResourceNotFoundException("Project not found: " + e.getProject().getProjectId()));
      existing.setProject(proj);
    }

    if (e.getManager() != null && e.getManager().getManagerId() != null) {
      Manager mgr = managerRepo.findById(e.getManager().getManagerId())
          .orElseThrow(() -> new ResourceNotFoundException("Manager not found: " + e.getManager().getManagerId()));
      existing.setManager(mgr);
    }

    if (e.getChangedBy() != null) existing.setChangedBy(e.getChangedBy());
    existing.setLastUpdatedDate(java.time.LocalDate.now());

    return employeeRepo.save(existing);
  }

  public void delete(Integer id) {
    if (!employeeRepo.existsById(id)) {
      throw new ResourceNotFoundException("Employee not found: " + id);
    }
    employeeRepo.deleteById(id);
  }
}


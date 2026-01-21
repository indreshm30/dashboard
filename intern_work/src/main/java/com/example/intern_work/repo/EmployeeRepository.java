package com.example.intern_work.repo;

import com.example.intern_work.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
    List<Employee> findByManagerManagerId(Integer managerId);
    List<Employee> findByEmpIdIn(List<Integer> empIds);
    Optional<Employee> findById(Integer empId);
}

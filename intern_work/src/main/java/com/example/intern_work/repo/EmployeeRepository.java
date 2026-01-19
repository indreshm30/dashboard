package com.example.intern_work.repo;

import com.example.intern_work.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
    List<Employee> findByManagerManagerId(Integer managerId);
    List<Employee> findByEmpIdIn(List<Integer> empIds);
}

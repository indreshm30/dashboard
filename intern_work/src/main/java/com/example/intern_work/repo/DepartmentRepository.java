package com.example.intern_work.repo;

import com.example.intern_work.entity.Department;
import com.example.intern_work.entity.Employee;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Integer> {
   List<Department> findByDeptIdIn(List<Integer> deptIds);
}

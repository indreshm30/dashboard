package com.example.intern_work.service;

import com.example.intern_work.entity.Employee;
import com.example.intern_work.entity.Revenue;
import com.example.intern_work.repo.EmployeeRepository;
import com.example.intern_work.repo.RevenueRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RevenueService {

    private final RevenueRepository revenueRepository;
    private final EmployeeRepository employeeRepository;

    public RevenueService(RevenueRepository revenueRepository, EmployeeRepository employeeRepository) {
        this.revenueRepository = revenueRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<Revenue> getAll() {
        return revenueRepository.findAll();
    }

    public Revenue create(Revenue revenue) {
        if (revenue.getEmployee() == null || revenue.getEmployee().getEmpId() == null) {
            throw new RuntimeException("employee.empId is required in request body");
        }

        Integer empId = revenue.getEmployee().getEmpId();
        Employee emp = employeeRepository.findById(empId)
                .orElseThrow(() -> new RuntimeException("Employee not found: " + empId));

       
        revenue.setEmployee(emp);

        

        return revenueRepository.save(revenue);
    }
}

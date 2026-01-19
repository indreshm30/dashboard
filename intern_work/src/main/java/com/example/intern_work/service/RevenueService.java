package com.example.intern_work.service;

import com.example.intern_work.entity.Employee;
import com.example.intern_work.entity.Revenue;
import com.example.intern_work.repo.EmployeeRepository;
import com.example.intern_work.repo.ManagerRepository;
import com.example.intern_work.repo.RevenueRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
public class RevenueService {

    private final RevenueRepository revenueRepository;
    private final EmployeeRepository employeeRepository;
    private final ManagerRepository managerRepository;

    public RevenueService(RevenueRepository revenueRepository, EmployeeRepository employeeRepository, ManagerRepository managerRepository) {
        this.revenueRepository = revenueRepository;
        this.employeeRepository = employeeRepository;
        this.managerRepository = managerRepository;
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

    /**
     * Get total revenue for all employees reporting to a manager (directly or indirectly) plus the manager's own revenue
     * @param managerId The manager ID
     * @return Map containing totalRevenue and managerEmployeeId
     */
    public Map<String, Object> getRevenueByManagerId(Integer managerId) {
        Set<Integer> allEmployeeIds = new HashSet<>();
        
        // Recursively collect all employee IDs under this manager
        collectEmployeeIdsRecursively(managerId, allEmployeeIds);
        
        // Always include the manager's own revenue
        // The manager's employeeId is the same as their managerId
        allEmployeeIds.add(managerId);
        Integer managerEmployeeId = managerId;
        
        // Convert set to list and fetch revenue
        List<Integer> empIdList = new ArrayList<>(allEmployeeIds);
        
        // Calculate total revenue
        BigDecimal totalRevenue = BigDecimal.ZERO;
        if (!empIdList.isEmpty()) {
            List<Revenue> revenues = revenueRepository.findByEmployeeEmpIdIn(empIdList);
            for (Revenue revenue : revenues) {
                if (revenue.getRevenue() != null) {
                    totalRevenue = totalRevenue.add(revenue.getRevenue());
                }
            }
        }
        
        // Build response map
        Map<String, Object> response = new HashMap<>();
        response.put("totalRevenue", totalRevenue);
        response.put("managerEmployeeId", managerEmployeeId);
        response.put("totalEmployees", allEmployeeIds.size());
        return response;
    }

    /**
     * Recursively collect all employee IDs that report to a manager (directly or indirectly)
     * @param managerId The manager ID
     * @param collectedIds Set to collect employee IDs
     */
    private void collectEmployeeIdsRecursively(Integer managerId, Set<Integer> collectedIds) {
        // Find all employees directly reporting to this manager
        List<Employee> directReports = employeeRepository.findByManagerManagerId(managerId);
        
        for (Employee employee : directReports) {
            Integer empId = employee.getEmpId();
            if(empId==managerId) {
                continue; // Avoid self-referencing loops
            }
            collectedIds.add(empId);
            
            // Check if this employee is also a manager
            // If so, recursively get their subordinates
            if (managerRepository.findById(empId).isPresent()) {
                collectEmployeeIdsRecursively(empId, collectedIds);
            }
        }
    }
}

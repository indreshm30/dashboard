package com.example.intern_work.service;

import com.example.intern_work.entity.Employee;
import com.example.intern_work.entity.Revenue;
import com.example.intern_work.entity.Department;
import com.example.intern_work.repo.DepartmentRepository;
import com.example.intern_work.repo.EmployeeRepository;
import com.example.intern_work.repo.ManagerRepository;
import com.example.intern_work.repo.RevenueRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class RevenueService {

    private final RevenueRepository revenueRepository;
    private final EmployeeRepository employeeRepository;
    private final ManagerRepository managerRepository;
    private final DepartmentRepository departmentRepository;

    public RevenueService(RevenueRepository revenueRepository, EmployeeRepository employeeRepository, ManagerRepository managerRepository, DepartmentRepository departmentRepository) {
        this.revenueRepository = revenueRepository;
        this.employeeRepository = employeeRepository;
        this.managerRepository = managerRepository;
        this.departmentRepository = departmentRepository;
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
     * @return Map containing totalRevenue, managerEmployeeId, totalEmployees, totalDepartments, and departmentRevenues
     */
    public Map<String, Object> getRevenueByManagerId(Integer managerId) {
        // Validate manager exists
        if (managerId == null) {
            throw new IllegalArgumentException("Manager ID cannot be null");
        }
        if (!managerRepository.existsById(managerId)) {
            throw new RuntimeException("Manager not found: " + managerId);
        }
        
        // Fetch all manager IDs upfront to avoid N+1 queries
        Set<Integer> allManagerIds = managerRepository.findAll().stream()
                .map(m -> m.getManagerId())
                .filter(id -> id != null)
                .collect(Collectors.toSet());
        
        Set<Integer> allEmployeeIds = new HashSet<>();
        Set<Integer> visited = new HashSet<>(); // Prevent infinite loops in circular hierarchies
        
        // Recursively collect all employee IDs under this manager
        collectEmployeeIdsRecursively(managerId, allEmployeeIds, visited, allManagerIds);
        
        // Always include the manager's own revenue
        allEmployeeIds.add(managerId);
        
        // Convert set to list and fetch revenue
        List<Integer> empIdList = new ArrayList<>(allEmployeeIds);
        
        // Calculate total revenue and build employee revenue map
        BigDecimal totalRevenue = BigDecimal.ZERO;
        Map<Integer, BigDecimal> empRevenueMap = new HashMap<>();
        Map<LocalDate, BigDecimal> monthlyRevenueMap = new HashMap<>();
        if (!empIdList.isEmpty()) {
            List<Revenue> revenues = revenueRepository.findByEmployeeEmpIdIn(empIdList);
            for (Revenue revenue : revenues) {
                if (revenue.getRevenue() != null && revenue.getEmployee() != null) {
                    totalRevenue = totalRevenue.add(revenue.getRevenue());
                    // Aggregate employee revenue (in case employee has multiple revenue records)
                    empRevenueMap.merge(revenue.getEmployee().getEmpId(), revenue.getRevenue(), BigDecimal::add);
                    // Aggregate monthly revenue (in case multiple employees have revenue in same month)
                    if (revenue.getMonth() != null) {
                        monthlyRevenueMap.merge(revenue.getMonth(), revenue.getRevenue(), BigDecimal::add);
                    }
                }
            }
        }
        
        // Calculate department revenues
        Map<Integer, BigDecimal> deptRevenueMap = new HashMap<>();
        Set<Integer> allDeptIds = new HashSet<>();
        
        if (!empIdList.isEmpty()) {
            List<Employee> employees = employeeRepository.findByEmpIdIn(empIdList);
            for (Employee emp : employees) {
                if (emp.getDepartment() != null && emp.getDepartment().getDeptId() != null) {
                    Integer deptId = emp.getDepartment().getDeptId();
                    allDeptIds.add(deptId);
                    BigDecimal empRev = empRevenueMap.getOrDefault(emp.getEmpId(), BigDecimal.ZERO);
                    deptRevenueMap.merge(deptId, empRev, BigDecimal::add);
                }
            }
        }
        
        // Build department revenue response list
        List<Map<String, Object>> deptRevenueResponse = new ArrayList<>();
        if (!allDeptIds.isEmpty()) {
            List<Department> deptList = departmentRepository.findByDeptIdIn(new ArrayList<>(allDeptIds));
            for (Department dept : deptList) {
                Integer deptId = dept.getDeptId();
                BigDecimal deptRev = deptRevenueMap.getOrDefault(deptId, BigDecimal.ZERO);
                Map<String, Object> deptMap = new HashMap<>();
                deptMap.put("deptId", deptId);
                deptMap.put("deptName", dept.getDeptName());
                deptMap.put("totalRevenue", deptRev);
                deptRevenueResponse.add(deptMap);
            }
        }
         
        List<Map<String, Object>> monthlyRevenueResponse = new ArrayList<>();
        // Sort entries by month (LocalDate) in ascending order
        monthlyRevenueMap.entrySet().stream()
                .sorted(Map.Entry.comparingByKey())
                .forEach(entry -> {
                    Map<String, Object> monthMap = new HashMap<>();
                    monthMap.put("month", entry.getKey());
                    monthMap.put("totalRevenue", entry.getValue());
                    monthlyRevenueResponse.add(monthMap);
                });

        // Build response map
        Map<String, Object> response = new HashMap<>();
        response.put("totalRevenue", totalRevenue);
        response.put("managerEmployeeId", managerId);
        response.put("totalEmployees", allEmployeeIds.size());
        response.put("totalDepartments", allDeptIds.size());
        response.put("departmentRevenues", deptRevenueResponse);
        response.put("monthlyRevenues", monthlyRevenueResponse);
        return response;
    }

    /**
     * Recursively collect all employee IDs that report to a manager (directly or indirectly)
     * @param managerId The manager ID
     * @param collectedIds Set to collect employee IDs
     * @param visited Set to track visited manager IDs to prevent infinite loops
     * @param allManagerIds Set of all manager IDs (pre-fetched to avoid N+1 queries)
     */
    private void collectEmployeeIdsRecursively(Integer managerId, Set<Integer> collectedIds, Set<Integer> visited, Set<Integer> allManagerIds) {
        // Prevent infinite loops in case of circular manager hierarchies
        if (visited.contains(managerId)) {
            return;
        }
        visited.add(managerId);
        
        // Find all employees directly reporting to this manager
        List<Employee> directReports = employeeRepository.findByManagerManagerId(managerId);
        
        for (Employee employee : directReports) {
            Integer empId = employee.getEmpId();
            if (empId == null || empId.equals(managerId)) {
                continue; // Avoid self-referencing loops
            }
            collectedIds.add(empId);
            
            // Check if this employee is also a manager using pre-fetched set (avoids N+1 query)
            if (allManagerIds.contains(empId)) {
                collectEmployeeIdsRecursively(empId, collectedIds, visited, allManagerIds);
            }
        }
    }
}

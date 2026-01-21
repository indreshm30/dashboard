// package com.example.intern_work.service;

// import java.math.BigDecimal;
// import java.math.RoundingMode;
// import java.util.HashMap;
// import java.util.Map;
// import java.util.List;
// import org.springframework.stereotype.Service;
// import com.example.intern_work.repo.KPI1Repository;
// import com.example.intern_work.repo.KPI2Repository;
// import com.example.intern_work.repo.KPI3Repository;

// import com.example.intern_work.entity.KPI1;
// import com.example.intern_work.entity.KPI2;
// import com.example.intern_work.entity.KPI3;
// import com.example.intern_work.entity.CompanyPerformance;
// import com.example.intern_work.entity.Employee;
// import com.example.intern_work.entity.Manager;

// import com.example.intern_work.repo.CompanyPerformanceRepository;
// import com.example.intern_work.repo.EmployeeRepository;

// @Service
// public class PLIService {

//     private final CompanyPerformanceRepository companyPerformanceRepository;
//     private final KPI1Repository kpi1Repository;
//     private final KPI2Repository kpi2Repository;
//     private final KPI3Repository kpi3Repository;
//     private final EmployeeRepository employeeRepository;

//     public PLIService(CompanyPerformanceRepository companyPerformanceRepository,
//                      KPI1Repository kpi1Repository,
//                      KPI2Repository kpi2Repository,
//                      KPI3Repository kpi3Repository,
//                      EmployeeRepository employeeRepository) {
//         this.companyPerformanceRepository = companyPerformanceRepository;
//         this.kpi1Repository = kpi1Repository;
//         this.kpi2Repository = kpi2Repository;
//         this.kpi3Repository = kpi3Repository;
//         this.employeeRepository = employeeRepository;
//     }

//     public Map<Integer, Number> getPli(Integer managerId) {
//         if (managerId == null) {
//             throw new IllegalArgumentException("Manager ID cannot be null");
//         }

//         List<CompanyPerformance> performances = companyPerformanceRepository.findAll();
//         List<KPI1> kpi1List = kpi1Repository.findAll();
//         List<KPI2> kpi2List = kpi2Repository.findAll();
//         List<KPI3> kpi3List = kpi3Repository.findAll();
        
//         Map<Integer, Number> empPLI = new HashMap<>();
//         Map<String, BigDecimal> companyPerformance = new HashMap<>();
        
//         // Build company performance map
//         for (CompanyPerformance performance : performances) {
//             if (performance.getQuarter() != null && 
//                 performance.getRevenue() != null && 
//                 performance.getProfitability() != null) {
//                 companyPerformance.put(
//                     performance.getQuarter(),
//                     performance.getRevenue().add(performance.getProfitability())
//                 );
//             }
//         }
        
//         // Process KPI1
//         for (KPI1 kpi1 : kpi1List) {
//             BigDecimal pli = calculatePLI(kpi1.getEmpId(), kpi1.getQuarter(), 
//                                          kpi1.getAchieved(), kpi1.getTarget(), 
//                                          kpi1.getThreshold(), kpi1.getWeightage(),
//                                          managerId, companyPerformance);
//             if (pli != null) {
//                 empPLI.merge(kpi1.getEmpId(), pli, (existing, newValue) -> {
//                     BigDecimal existingBD = existing instanceof BigDecimal ? 
//                         (BigDecimal) existing : BigDecimal.valueOf(existing.doubleValue());
//                     BigDecimal newBD = newValue instanceof BigDecimal ? 
//                         (BigDecimal) newValue : BigDecimal.valueOf(newValue.doubleValue());
//                     return existingBD.add(newBD);
//                 });
//             }
//         }
        
//         // Process KPI2
//         for (KPI2 kpi2 : kpi2List) {
//             BigDecimal pli = calculatePLI(kpi2.getEmpId(), kpi2.getQuarter(), 
//                                          kpi2.getAchieved(), kpi2.getTarget(), 
//                                          kpi2.getThreshold(), kpi2.getWeightage(),
//                                          managerId, companyPerformance);
//             if (pli != null) {
//                 empPLI.merge(kpi2.getEmpId(), pli, (existing, newValue) -> {
//                     BigDecimal existingBD = existing instanceof BigDecimal ? 
//                         (BigDecimal) existing : BigDecimal.valueOf(existing.doubleValue());
//                     BigDecimal newBD = newValue instanceof BigDecimal ? 
//                         (BigDecimal) newValue : BigDecimal.valueOf(newValue.doubleValue());
//                     return existingBD.add(newBD);
//                 });
//             }
//         }
        
//         // Process KPI3
//         for (KPI3 kpi3 : kpi3List) {
//             BigDecimal pli = calculatePLI(kpi3.getEmpId(), kpi3.getQuarter(), 
//                                          kpi3.getAchieved(), kpi3.getTarget(), 
//                                          kpi3.getThreshold(), kpi3.getWeightage(),
//                                          managerId, companyPerformance);
//             if (pli != null) {
//                 empPLI.merge(kpi3.getEmpId(), pli, (existing, newValue) -> {
//                     BigDecimal existingBD = existing instanceof BigDecimal ? 
//                         (BigDecimal) existing : BigDecimal.valueOf(existing.doubleValue());
//                     BigDecimal newBD = newValue instanceof BigDecimal ? 
//                         (BigDecimal) newValue : BigDecimal.valueOf(newValue.doubleValue());
//                     return existingBD.add(newBD);
//                 });
//             }
//         }
        
//         // Return map containing all employee IDs and their final PLI
//         return empPLI;
//     }

//     /**
//      * Helper method to calculate PLI for a single KPI entry
//      */
//     private BigDecimal calculatePLI(Integer empId, String quarter, Integer achieved, 
//                                     Integer target, Integer threshold, BigDecimal weightage,
//                                     Integer managerId, Map<String, BigDecimal> companyPerformance) {
//         if (empId == null || quarter == null || achieved == null || 
//             target == null || threshold == null || weightage == null) {
//             return null;
//         }

//         // Get employee and validate manager
//         Employee employee = employeeRepository.findById(empId).orElse(null);
//         if (employee == null || employee.getManager() == null) {
//             return null;
//         }
        
//         Manager manager = employee.getManager();
//         Integer employeeManagerId = manager.getManagerId();
//         if (employeeManagerId == null || !employeeManagerId.equals(managerId)) {
//             return null;
//         }

//         // Get base CTC
//         Integer baseCtc = employee.getBaseCtc();
//         if (baseCtc == null || baseCtc <= 0) {
//             return null;
//         }

//         // Get company performance for the quarter
//         BigDecimal companyPerf = companyPerformance.get(quarter);
//         if (companyPerf == null) {
//             return null;
//         }

//         // Calculate quarterly CTC
//         BigDecimal ctcQuarterly = BigDecimal.valueOf(baseCtc)
//             .divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP);

//         // Calculate adjusted CTC: ctcQuarterly * (1 - companyPerformance)
//         BigDecimal adjustedCtc = ctcQuarterly.multiply(
//             BigDecimal.ONE.subtract(companyPerf)
//         );

//         // Calculate eligible amount
//         BigDecimal eligible = adjustedCtc.multiply(weightage);

//         // Calculate final PLI based on achievement
//         BigDecimal finalPli = BigDecimal.ZERO;
        
//         BigDecimal targetBD = BigDecimal.valueOf(target);
//         BigDecimal achievedBD = BigDecimal.valueOf(achieved);
//         BigDecimal thresholdBD = BigDecimal.valueOf(threshold);
        
//         // Check for division by zero
//         if (targetBD.compareTo(BigDecimal.ZERO) == 0) {
//             return null;
//         }
        
//         BigDecimal target125Percent = targetBD.multiply(BigDecimal.valueOf(1.25));

//         if (achievedBD.compareTo(target125Percent) >= 0) {
//             // Achieved >= 125% of target: full eligible amount
//             finalPli = eligible;
//         } else if (achievedBD.compareTo(thresholdBD) >= 0) {
//             // Achieved >= threshold: proportional to target
//             BigDecimal ratio = achievedBD.divide(targetBD, 4, RoundingMode.HALF_UP);
//             finalPli = eligible.multiply(ratio);
//         }
//         // If achieved < threshold, PLI remains zero

//         return finalPli;
//     }
// }

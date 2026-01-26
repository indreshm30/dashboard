package com.example.intern_work.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.HashMap;
import java.util.Map;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.example.intern_work.repo.KPIRepository;

import com.example.intern_work.entity.KPI;
import com.example.intern_work.entity.CompanyPerformance;
import com.example.intern_work.entity.Employee;
import com.example.intern_work.entity.Manager;

import com.example.intern_work.repo.CompanyPerformanceRepository;
import com.example.intern_work.repo.EmployeeRepository;

@Service
public class PLIService {

    private static final Logger logger = LoggerFactory.getLogger(PLIService.class);

    
    public static class PLIResult {
        private BigDecimal eligibleAmount;
        private BigDecimal finalPli;

        public PLIResult() {
            this.eligibleAmount = BigDecimal.ZERO;
            this.finalPli = BigDecimal.ZERO;
        }

        public PLIResult(BigDecimal eligibleAmount, BigDecimal finalPli) {
            this.eligibleAmount = eligibleAmount != null ? eligibleAmount : BigDecimal.ZERO;
            this.finalPli = finalPli != null ? finalPli : BigDecimal.ZERO;
        }

        public BigDecimal getEligibleAmount() {
            return eligibleAmount;
        }

        public void setEligibleAmount(BigDecimal eligibleAmount) {
            this.eligibleAmount = eligibleAmount != null ? eligibleAmount : BigDecimal.ZERO;
        }

        public BigDecimal getFinalPli() {
            return finalPli;
        }

        public void setFinalPli(BigDecimal finalPli) {
            this.finalPli = finalPli != null ? finalPli : BigDecimal.ZERO;
        }
    }

    private final CompanyPerformanceRepository companyPerformanceRepository;
    private final KPIRepository kpiRepository;
    private final EmployeeRepository employeeRepository;

    public PLIService(CompanyPerformanceRepository companyPerformanceRepository,
                    KPIRepository kpiRepository,
                     EmployeeRepository employeeRepository) {
        this.companyPerformanceRepository = companyPerformanceRepository;
        this.kpiRepository = kpiRepository;
        this.employeeRepository = employeeRepository;
    }
    
    public Map<String,Object> getEmpPLI(Integer employeeId){
        // Get employee PLI list
        List<KPI> employeePLI = kpiRepository.findByEmpId(employeeId);
        
        if (employeePLI == null || employeePLI.isEmpty()) {
            logger.warn("No KPI records found for employee ID: {}", employeeId);
            return new HashMap<>();
        }
        
        // Get employee and CTC
        Employee employee = employeeRepository.findById(employeeId)
            .orElseThrow(() -> new RuntimeException("Employee not found: " + employeeId));
        
        Integer baseCtc = employee.getBaseCtc();
        if (baseCtc == null || baseCtc <= 0) {
            logger.warn("Invalid or missing CTC for employee ID: {}", employeeId);
            return new HashMap<>();
        }
        
        BigDecimal ctc = BigDecimal.valueOf(baseCtc);
        ctc = ctc.divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP);
        String quarter = employeePLI.get(0).getQuarter();
        BigDecimal companyPerformance = BigDecimal.ZERO;
        List<CompanyPerformance> performances = companyPerformanceRepository.findAll();
        for (CompanyPerformance performance : performances) {
            if (performance.getQuarter() != null && performance.getQuarter().equals(quarter)) {
                if (performance.getRevenue() != null && performance.getProfitability() != null) {
                    companyPerformance = performance.getRevenue().add(performance.getProfitability());
                }
            }
        }
        ctc = ctc.multiply(BigDecimal.ONE.subtract(companyPerformance));

        // Map to store KPI name -> {eligibleAmount, payableAmount}
        Map<String, Object> result = new HashMap<>();
        
        // Track totals
        BigDecimal totalEligibleAmount = BigDecimal.ZERO;
        BigDecimal totalPayableAmount = BigDecimal.ZERO;
        
        // Loop over employeePLI list
        for (KPI kpi : employeePLI) {
            String kpiName = kpi.getKpiName();
            BigDecimal weightage = kpi.getWeightage();
            Integer threshold = kpi.getThreshold();
            Integer target = kpi.getTarget();
            Integer achieved = kpi.getAchieved();
            
            // Skip if required fields are missing
            if (kpiName == null || weightage == null || threshold == null || 
                target == null || achieved == null || target == 0) {
                logger.warn("Skipping KPI with missing or invalid data for employee ID: {}", employeeId);
                continue;
            }
            
            // Calculate eligibleAmount = ctc * weightage
            BigDecimal eligibleAmount = ctc.multiply(weightage);
            
            // Calculate payableAmount
            BigDecimal payableAmount = BigDecimal.ZERO;
            BigDecimal achievedBD = BigDecimal.valueOf(achieved);
            BigDecimal targetBD = BigDecimal.valueOf(target);
            BigDecimal thresholdBD = BigDecimal.valueOf(threshold);
            BigDecimal target125Percent = targetBD.multiply(BigDecimal.valueOf(1.25));
            
            if (achievedBD.compareTo(target125Percent) >= 0) {
                // If Achieved >= target * 1.25: payableAmount = eligibleAmount
                payableAmount = eligibleAmount;
            } else if (achievedBD.compareTo(thresholdBD) >= 0) {
                // If Achieved >= Threshold: payableAmount = Achieved/target * eligibleAmount
                BigDecimal ratio = achievedBD.divide(targetBD, 4, RoundingMode.HALF_UP);
                payableAmount = eligibleAmount.multiply(ratio);
            }
            // else payableAmount = 0 (already initialized)
            
            // Create map for this KPI
            Map<String, BigDecimal> kpiResult = new HashMap<>();
            kpiResult.put("eligibleAmount", eligibleAmount);
            kpiResult.put("payableAmount", payableAmount);
            
            // Add to result map
            result.put(kpiName, kpiResult);
            
            // Accumulate totals
            totalEligibleAmount = totalEligibleAmount.add(eligibleAmount);
            totalPayableAmount = totalPayableAmount.add(payableAmount);
        }
        
        // Add total entry
        Map<String, BigDecimal> totalResult = new HashMap<>();
        totalResult.put("eligibleAmount", totalEligibleAmount);
        totalResult.put("payableAmount", totalPayableAmount);
        result.put("total", totalResult);
        
        return result;
    }
    
    public List<Integer> getEmpIds(Integer managerId){
    List<Employee> employeesUnderManager = employeeRepository.findByManagerManagerId(managerId);
        Set<Integer> employeeIds = employeesUnderManager.stream()
            .map(Employee::getEmpId)
            .filter(id -> id != null)
            .collect(Collectors.toSet()); 
        employeeIds.remove(managerId);
    List<KPI> kpiList = kpiRepository.findAll();
    Set<Integer> KPIemployeeIds = kpiList.stream()
            .map(KPI::getEmpId)
            .filter(id -> id != null)
            .collect(Collectors.toSet()); 
    List<Integer> result = employeeIds.stream()
            .filter(id -> !KPIemployeeIds.contains(id))
            .collect(Collectors.toList());
    return result;
    }
    
    public List<Integer> getExistingEmpIds(Integer managerId){
    List<Employee> employeesUnderManager = employeeRepository.findByManagerManagerId(managerId);
        Set<Integer> employeeIds = employeesUnderManager.stream()
            .map(Employee::getEmpId)
            .filter(id -> id != null)
            .collect(Collectors.toSet()); 
        employeeIds.remove(managerId);
    List<KPI> kpiList = kpiRepository.findAll();
    Set<Integer> KPIemployeeIds = kpiList.stream()
            .map(KPI::getEmpId)
            .filter(id -> id != null)
            .collect(Collectors.toSet()); 
    List<Integer> result = employeeIds.stream()
            .filter(id -> KPIemployeeIds.contains(id))
            .collect(Collectors.toList());
    return result;
    }

    public Map<Integer, PLIResult> getPli(Integer managerId) {
        if (managerId == null) {
            throw new IllegalArgumentException("Manager ID cannot be null");
        }

        logger.debug("Calculating PLI for manager ID: {}", managerId);

        // Fetch all company performances and build map
        List<CompanyPerformance> performances = companyPerformanceRepository.findAll();
        Map<String, BigDecimal> companyPerformance = new HashMap<>();
        
        // Build company performance map (revenue + profitability per quarter)
        // Sum all performance values for the same quarter
        for (CompanyPerformance performance : performances) {
            if (performance.getQuarter() != null && 
                performance.getRevenue() != null && 
                performance.getProfitability() != null) {
                BigDecimal quarterValue = performance.getRevenue().add(performance.getProfitability());
                companyPerformance.merge(
                    performance.getQuarter(),
                    quarterValue,
                    BigDecimal::add
                );
            }
        }
        
        if (companyPerformance.isEmpty()) {
            logger.warn("No company performance data found");
        }

        // Get all employees under this manager to optimize queries
        List<Employee> employeesUnderManager = employeeRepository.findByManagerManagerId(managerId);
        Set<Integer> employeeIds = employeesUnderManager.stream()
            .map(Employee::getEmpId)
            .filter(id -> id != null)
            .collect(Collectors.toSet());
        
        if (employeeIds.isEmpty()) {
            logger.info("No employees found for manager ID: {}", managerId);
            return new HashMap<>();
        }

        // Fetch all KPIs and filter by employee IDs to reduce processing
        List<KPI> kpiList = kpiRepository.findAll();
        
        // Pre-fetch all employees to avoid N+1 queries
        Map<Integer, Employee> employeeMap = employeeRepository.findByEmpIdIn(
            kpiList.stream()
                .map(KPI::getEmpId)
                .filter(id -> id != null)
                .distinct()
                .collect(Collectors.toList())
        ).stream()
        .collect(Collectors.toMap(Employee::getEmpId, emp -> emp));
        
        // Group KPIs by employee ID
        Map<Integer, List<KPI>> kpisByEmployee = kpiList.stream()
            .filter(kpi -> employeeIds.contains(kpi.getEmpId()))
            .collect(Collectors.groupingBy(KPI::getEmpId));
        
        Map<Integer, PLIResult> empPLIResults = new HashMap<>();
        Map<Integer, Integer> kpiCountPerEmployee = new HashMap<>();
        
        // Process each employee's KPIs
        for (Map.Entry<Integer, List<KPI>> entry : kpisByEmployee.entrySet()) {
            Integer empId = entry.getKey();
            List<KPI> employeeKpis = entry.getValue();
            Employee employee = employeeMap.get(empId);
            
            if (employee == null) {
                continue;
            }
            
            // Sum all weightages for this employee across all KPIs
            BigDecimal totalWeightage = employeeKpis.stream()
                .map(KPI::getWeightage)
                .filter(w -> w != null)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
            
            // Get the first valid quarter from employee's KPIs for eligible amount calculation
            String quarterForEligible = employeeKpis.stream()
                .map(KPI::getQuarter)
                .filter(q -> q != null && companyPerformance.containsKey(q))
                .findFirst()
                .orElse(null);
            
            // Calculate eligible amount once per employee using total weightage
            BigDecimal eligibleAmount = null;
            if (quarterForEligible != null && totalWeightage.compareTo(BigDecimal.ZERO) > 0) {
                eligibleAmount = calculateEligibleAmount(
                    empId,
                    quarterForEligible,
                    totalWeightage,
                    managerId,
                    companyPerformance,
                    employee
                );
            }
            
            // Calculate PLI for each KPI and sum them
            BigDecimal totalPli = BigDecimal.ZERO;
            for (KPI kpi : employeeKpis) {
                BigDecimal pli = calculatePLI(
                    kpi.getEmpId(), 
                    kpi.getQuarter(), 
                    kpi.getAchieved(), 
                    kpi.getTarget(), 
                    kpi.getThreshold(), 
                    kpi.getWeightage(),
                    managerId, 
                    companyPerformance,
                    employee
                );
                
                if (pli != null) {
                    totalPli = totalPli.add(pli);
                }
            }
            
            // Create result with eligible amount (calculated once) and total PLI (summed across KPIs)
            if (eligibleAmount != null || totalPli.compareTo(BigDecimal.ZERO) > 0) {
                PLIResult result = new PLIResult(
                    eligibleAmount != null ? eligibleAmount : BigDecimal.ZERO,
                    totalPli
                );
                empPLIResults.put(empId, result);
                kpiCountPerEmployee.put(empId, employeeKpis.size());
            }
        }
        
        // Log summary information
        logger.debug("Calculated PLI for {} employees under manager ID: {}", empPLIResults.size(), managerId);
        if (logger.isTraceEnabled()) {
            kpiCountPerEmployee.forEach((empId, count) -> {
                if (count > 1) {
                    logger.trace("Employee {} has {} KPI records contributing to PLI", empId, count);
                }
            });
        }
        
        return empPLIResults;
    }
    public BigDecimal calculateEligibleAmount(Integer empId, String quarter, BigDecimal weightage,
                                             Integer managerId, Map<String, BigDecimal> companyPerformance,
                                             Employee employee) {
        // Validate input parameters
        if (empId == null || quarter == null || weightage == null) {
            logger.debug("Skipping eligible amount calculation for empId {}: missing required parameters", empId);
            return null;
        }

        // Validate employee exists and has manager
        if (employee == null || employee.getManager() == null) {
            logger.debug("Skipping eligible amount calculation for empId {}: employee or manager not found", empId);
            return null;
        }
        
        // Validate manager matches
        Manager manager = employee.getManager();
        Integer employeeManagerId = manager.getManagerId();
        if (employeeManagerId == null || !employeeManagerId.equals(managerId)) {
            logger.debug("Skipping eligible amount calculation for empId {}: manager mismatch (expected {}, got {})", 
                empId, managerId, employeeManagerId);
            return null;
        }

        // Get base CTC
        Integer baseCtc = employee.getBaseCtc();
        if (baseCtc == null || baseCtc <= 0) {
            return null;
        }

        // Get company performance for the quarter
        BigDecimal companyPerf = companyPerformance.get(quarter);
        if (companyPerf == null) {
            logger.debug("Skipping eligible amount calculation for empId {}: company performance not found for quarter {}", 
                empId, quarter);
            return null;
        }

        // Validate company performance is within valid range (0-1)
        if (companyPerf.compareTo(BigDecimal.ZERO) < 0 || companyPerf.compareTo(BigDecimal.ONE) > 0) {
            logger.warn("Company performance value {} for quarter {} is outside valid range [0,1]", 
                companyPerf, quarter);
        }

        // Calculate quarterly CTC (Base CTC / 4)
        BigDecimal ctcQuarterly = BigDecimal.valueOf(baseCtc)
            .divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP);

        // Calculate adjusted CTC: ctcQuarterly * (1 - companyPerformance)
        BigDecimal adjustedCtc = ctcQuarterly.multiply(
            BigDecimal.ONE.subtract(companyPerf)
        );

        // Calculate eligible amount: adjusted CTC * weightage
        BigDecimal eligible = adjustedCtc.multiply(weightage);

        return eligible;
    }

    /**
     * Helper method to calculate PLI for a single KPI entry
     * 
     * PLI Calculation Formula:
     * 1. Quarterly CTC = Base CTC / 4
     * 2. Adjusted CTC = Quarterly CTC * (1 - Company Performance)
     * 3. Eligible Amount = Adjusted CTC * Weightage
     * 4. Final PLI:
     *    - If achieved >= 125% of target: Full eligible amount
     *    - If achieved >= threshold: Eligible * (achieved / target)
     *    - If achieved < threshold: 0
     */
    private BigDecimal calculatePLI(Integer empId, String quarter, Integer achieved, 
                                    Integer target, Integer threshold, BigDecimal weightage,
                                    Integer managerId, Map<String, BigDecimal> companyPerformance,
                                    Employee employee) {
        // Validate input parameters
        if (empId == null || quarter == null || achieved == null || 
            target == null || threshold == null || weightage == null) {
            logger.debug("Skipping PLI calculation for empId {}: missing required parameters", empId);
            return null;
        }

        // Validate employee exists and has manager
        if (employee == null || employee.getManager() == null) {
            logger.debug("Skipping PLI calculation for empId {}: employee or manager not found", empId);
            return null;
        }
        
        // Validate manager matches
        Manager manager = employee.getManager();
        Integer employeeManagerId = manager.getManagerId();
        if (employeeManagerId == null || !employeeManagerId.equals(managerId)) {
            logger.debug("Skipping PLI calculation for empId {}: manager mismatch (expected {}, got {})", 
                empId, managerId, employeeManagerId);
            return null;
        }

        // Get base CTC
        Integer baseCtc = employee.getBaseCtc();
        if (baseCtc == null || baseCtc <= 0) {
            return null;
        }

        // Get company performance for the quarter
        BigDecimal companyPerf = companyPerformance.get(quarter);
        if (companyPerf == null) {
            logger.debug("Skipping PLI calculation for empId {}: company performance not found for quarter {}", 
                empId, quarter);
            return null;
        }

        // Validate company performance is within valid range (0-1)
        if (companyPerf.compareTo(BigDecimal.ZERO) < 0 || companyPerf.compareTo(BigDecimal.ONE) > 0) {
            logger.warn("Company performance value {} for quarter {} is outside valid range [0,1]", 
                companyPerf, quarter);
        }

        // Calculate quarterly CTC (Base CTC / 4)
        BigDecimal ctcQuarterly = BigDecimal.valueOf(baseCtc)
            .divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP);

        // Calculate adjusted CTC: ctcQuarterly * (1 - companyPerformance)
        BigDecimal adjustedCtc = ctcQuarterly.multiply(
            BigDecimal.ONE.subtract(companyPerf)
        );

        // Calculate eligible amount: adjusted CTC * weightage
        BigDecimal eligible = adjustedCtc.multiply(weightage);

        // Calculate final PLI based on achievement
        BigDecimal targetBD = BigDecimal.valueOf(target);
        BigDecimal achievedBD = BigDecimal.valueOf(achieved);
        BigDecimal thresholdBD = BigDecimal.valueOf(threshold);
        
        // Validate target is not zero (to avoid division by zero)
        if (targetBD.compareTo(BigDecimal.ZERO) == 0) {
            logger.warn("Target is zero for empId {} in quarter {}, skipping PLI calculation", empId, quarter);
            return null;
        }
        
        BigDecimal finalPli = BigDecimal.ZERO;
        BigDecimal target125Percent = targetBD.multiply(BigDecimal.valueOf(1.25));

        if (achievedBD.compareTo(target125Percent) >= 0) {
            // Achieved >= 125% of target: full eligible amount
            finalPli = eligible;
        } else if (achievedBD.compareTo(thresholdBD) >= 0) {
            // Achieved >= threshold: proportional to target
            BigDecimal ratio = achievedBD.divide(targetBD, 4, RoundingMode.HALF_UP);
            finalPli = eligible.multiply(ratio);
        }
        // If achieved < threshold, PLI remains zero

        return finalPli;
    }
}

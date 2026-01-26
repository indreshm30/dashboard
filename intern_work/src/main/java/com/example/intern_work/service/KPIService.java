package com.example.intern_work.service;

import com.example.intern_work.entity.Employee;
import com.example.intern_work.entity.KPI;
import com.example.intern_work.exception.ResourceNotFoundException;
import com.example.intern_work.repo.EmployeeRepository;
import com.example.intern_work.repo.KPIRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class KPIService {

    private final KPIRepository kpiRepo;
    private final EmployeeRepository employeeRepo;

    public KPIService(KPIRepository kpiRepo, EmployeeRepository employeeRepo) {
        this.kpiRepo = kpiRepo;
        this.employeeRepo = employeeRepo;
    }

    public KPI createKpi(KPI kpi) {
        if (kpi.getEmpId() == null) {
            throw new IllegalArgumentException("empId is required");
        }

        Employee emp = employeeRepo.findById(kpi.getEmpId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with Emp_ID: " + kpi.getEmpId()));

       
        kpi.setEmployee(emp);

        return kpiRepo.save(kpi);
    }
    
     public List<KPI> createKpis(List<KPI> kpis) {
        return kpiRepo.saveAll(kpis);
    }

    public List<KPI> getAllKpis() {
        return kpiRepo.findAll();
    }

    public KPI getKpiById(Integer kpiId) {
        return kpiRepo.findById(kpiId)
                .orElseThrow(() -> new ResourceNotFoundException("KPI not found with KPI_ID: " + kpiId));
    }

    public List<KPI> getKpisByEmpId(Integer empId) {
        
        employeeRepo.findById(empId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with Emp_ID: " + empId));
        return kpiRepo.findByEmpId(empId);
    }
    public KPI upsert(Integer empId, String quarter, String kpiName, KPI incoming) {
    KPI kpi = kpiRepo.findByEmpIdAndQuarterAndKpiName(empId, quarter, kpiName)
        .orElseGet(KPI::new);
    
    kpi.setEmpId(empId);
    kpi.setQuarter(quarter);
    kpi.setKpiName(kpiName);
    
    kpi.setThreshold(incoming.getThreshold());
    kpi.setTarget(incoming.getTarget());
    kpi.setAchieved(incoming.getAchieved());
    kpi.setWeightage(incoming.getWeightage());

    return kpiRepo.save(kpi);
  }
}

package com.example.intern_work.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.math.BigDecimal;

@Entity
@Table(name = "KPI")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class KPI {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "KPI_ID")
    private Integer kpiId;

    @Column(name = "Emp_ID", nullable = false)
    private Integer empId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Emp_ID", referencedColumnName = "Emp_ID", insertable = false, updatable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Employee employee;

    @Column(name = "Quarter", length = 50)
    private String quarter;

    @Column(name = "KPI_Name", length = 100)
    private String kpiName;

    @Column(name = "Threshold", nullable = false)
    private Integer threshold;

    @Column(name = "Target", nullable = false)
    private Integer target;

    @Column(name = "Achieved", nullable = false)
    private Integer achieved;

    @Column(name = "Weightage", nullable = false, precision = 5, scale = 4)
    private BigDecimal weightage;

    public Integer getKpiId() { return kpiId; }
    public void setKpiId(Integer kpiId) { this.kpiId = kpiId; }

    public Integer getEmpId() { return empId; }
    public void setEmpId(Integer empId) { this.empId = empId; }

    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }

    public String getQuarter() { return quarter; }
    public void setQuarter(String quarter) { this.quarter = quarter; }

    public String getKpiName() { return kpiName; }
    public void setKpiName(String kpiName) { this.kpiName = kpiName; }

    public Integer getThreshold() { return threshold; }
    public void setThreshold(Integer threshold) { this.threshold = threshold; }

    public Integer getTarget() { return target; }
    public void setTarget(Integer target) { this.target = target; }

    public Integer getAchieved() { return achieved; }
    public void setAchieved(Integer achieved) { this.achieved = achieved; }

    public BigDecimal getWeightage() { return weightage; }
    public void setWeightage(BigDecimal weightage) { this.weightage = weightage; }
}

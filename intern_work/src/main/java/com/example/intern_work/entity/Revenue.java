package com.example.intern_work.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "Revenue")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Revenue {

    @Id
    @Column(name = "Revenue_ID", nullable = false)
    private Integer revenueId;

    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "Emp_ID", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Employee employee;

    @Column(name = "Emp_Name", nullable = false, length = 100)
    private String empName;

    @Column(name = "Month", nullable = false)
    private LocalDate month;

    @Column(name = "Cost", nullable = false, precision = 15, scale = 2)
    private BigDecimal cost;

    @Column(name = "Cost_Currency", nullable = false, length = 5)
    private String costCurrency;

    @Column(name = "Revenue", nullable = false, precision = 15, scale = 2)
    private BigDecimal revenue;

    @Column(name = "Revenue_Currency", nullable = false, length = 5)
    private String revenueCurrency;

    public Revenue() {}

    public Integer getRevenueId() { return revenueId; }
    public void setRevenueId(Integer revenueId) { this.revenueId = revenueId; }

    public Employee getEmployee() { return employee; }
    public void setEmployee(Employee employee) { this.employee = employee; }

    public String getEmpName() { return empName; }
    public void setEmpName(String empName) { this.empName = empName; }

    public LocalDate getMonth() { return month; }
    public void setMonth(LocalDate month) { this.month = month; }

    public BigDecimal getCost() { return cost; }
    public void setCost(BigDecimal cost) { this.cost = cost; }

    public String getCostCurrency() { return costCurrency; }
    public void setCostCurrency(String costCurrency) { this.costCurrency = costCurrency; }

    public BigDecimal getRevenue() { return revenue; }
    public void setRevenue(BigDecimal revenue) { this.revenue = revenue; }

    public String getRevenueCurrency() { return revenueCurrency; }
    public void setRevenueCurrency(String revenueCurrency) { this.revenueCurrency = revenueCurrency; }
}

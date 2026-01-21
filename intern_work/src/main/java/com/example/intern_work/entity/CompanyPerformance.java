package com.example.intern_work.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "Company_Performance")
public class CompanyPerformance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "Comp_Perf_ID")
    private Integer compPerfId;

    @Column(name = "Quarter", length = 50, nullable = false)
    private String quarter;

    @Column(name = "Revenue", precision = 5, scale = 4)
    private BigDecimal revenue;

    @Column(name = "Profitability", precision = 5, scale = 4)
    private BigDecimal profitability;

    public CompanyPerformance() {}

    public CompanyPerformance(String quarter, BigDecimal revenue, BigDecimal profitability) {
        this.quarter = quarter;
        this.revenue = revenue;
        this.profitability = profitability;
    }
    
    public Integer getCompPerfId() { return compPerfId; }
    public void setCompPerfId(Integer compPerfId) { this.compPerfId = compPerfId; }

    public String getQuarter() { return quarter; }
    public void setQuarter(String quarter) { this.quarter = quarter; }

    public BigDecimal getRevenue() { return revenue; }
    public void setRevenue(BigDecimal revenue) { this.revenue = revenue; }

    public BigDecimal getProfitability() { return profitability; }
    public void setProfitability(BigDecimal profitability) { this.profitability = profitability; }
}

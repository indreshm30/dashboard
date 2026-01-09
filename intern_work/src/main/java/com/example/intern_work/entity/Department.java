package com.example.intern_work.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "Department")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Department {

  @Id
  @Column(name = "Dept_ID")
  private Integer deptId;

  @Column(name = "Dept_Name", nullable = false, length = 100)
  private String deptName;

  @Column(name = "Status", length = 100)
  private String status;

  public Integer getDeptId() { return deptId; }
  public void setDeptId(Integer deptId) { this.deptId = deptId; }

  public String getDeptName() { return deptName; }
  public void setDeptName(String deptName) { this.deptName = deptName; }

  public String getStatus() { return status; }
  public void setStatus(String status) { this.status = status; }
}

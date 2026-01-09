package com.example.intern_work.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "Employee")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Employee {

  @Id
  @Column(name = "Emp_ID")
  private Integer empId;

  @Column(name = "Emp_Name", nullable = false, length = 100)
  private String empName;

  @Column(name = "Grade", length = 50)
  private String grade;

  @Column(name = "Created_Date")
  private LocalDate createdDate;

  @Column(name = "Employment_Type", length = 50)
  private String employmentType;

  @Column(name = "Base_CTC")
  private Integer baseCtc;

  @Column(name = "Fixed_Pay")
  private Integer fixedPay;

  @Column(name = "Variable_Pay")
  private Integer variablePay;

  @Column(name = "Emp_Status", length = 50)
  private String empStatus;

  @Column(name = "Email", nullable = false, unique = true, length = 150)
  private String email;

  @Column(name = "Phone", length = 50)
  private String phone;

  @Column(name = "Location", length = 50)
  private String location;

 
  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "Manager_ID", referencedColumnName = "Manager_ID")
  @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
  private Manager manager;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "Dept_ID", referencedColumnName = "Dept_ID", nullable = false)
  private Department department;

  @ManyToOne(fetch = FetchType.LAZY, optional = false)
  @JoinColumn(name = "Project_ID", referencedColumnName = "Project_ID", nullable = false)
  private Project project;

  @Column(name = "Last_Updated_Date")
  private LocalDate lastUpdatedDate;

  @Column(name = "Changed_By", nullable = false, length = 100)
  private String changedBy;

  public Integer getEmpId() { return empId; }
  public void setEmpId(Integer empId) { this.empId = empId; }

  public String getEmpName() { return empName; }
  public void setEmpName(String empName) { this.empName = empName; }

  public String getGrade() { return grade; }
  public void setGrade(String grade) { this.grade = grade; }

  public LocalDate getCreatedDate() { return createdDate; }
  public void setCreatedDate(LocalDate createdDate) { this.createdDate = createdDate; }

  public String getEmploymentType() { return employmentType; }
  public void setEmploymentType(String employmentType) { this.employmentType = employmentType; }

  public Integer getBaseCtc() { return baseCtc; }
  public void setBaseCtc(Integer baseCtc) { this.baseCtc = baseCtc; }

  public Integer getFixedPay() { return fixedPay; }
  public void setFixedPay(Integer fixedPay) { this.fixedPay = fixedPay; }

  public Integer getVariablePay() { return variablePay; }
  public void setVariablePay(Integer variablePay) { this.variablePay = variablePay; }

  public String getEmpStatus() { return empStatus; }
  public void setEmpStatus(String empStatus) { this.empStatus = empStatus; }

  public String getEmail() { return email; }
  public void setEmail(String email) { this.email = email; }

  public String getPhone() { return phone; }
  public void setPhone(String phone) { this.phone = phone; }

  public String getLocation() { return location; }
  public void setLocation(String location) { this.location = location; }

  public Manager getManager() { return manager; }
  public void setManager(Manager manager) { this.manager = manager; }

  public Department getDepartment() { return department; }
  public void setDepartment(Department department) { this.department = department; }

  public Project getProject() { return project; }
  public void setProject(Project project) { this.project = project; }

  public LocalDate getLastUpdatedDate() { return lastUpdatedDate; }
  public void setLastUpdatedDate(LocalDate lastUpdatedDate) { this.lastUpdatedDate = lastUpdatedDate; }

  public String getChangedBy() { return changedBy; }
  public void setChangedBy(String changedBy) { this.changedBy = changedBy; }

}

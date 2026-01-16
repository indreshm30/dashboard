package com.example.intern_work.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;

@Entity
@Table(name = "Manager")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Manager {

  @Id
  @Column(name = "Manager_ID")
  private Integer managerId;
  
  @JsonIgnore
  @Column(name="Password_Hash",length = 255,nullable = false)
  private String password_hash;
  
  @Transient
  @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
  private String password;

  @Column(name = "Span_Of_Control", length = 50)
  private String spanOfControl;

  @Column(name = "Is_HR_Manager")
  private Boolean isHrManager;

  @Column(name = "Level")
  private Integer level;

  @Column(name = "Manager_Name", length = 100)
  private String managerName;
  
  public String getPassword_hash() { return password_hash; }
  public void setPassword_hash(String password_hash) { this.password_hash = password_hash; } 
   
  public String getPassword() { return password; }
  public void setPassword(String password) { this.password = password; }
 
  public Integer getManagerId() { return managerId; }
  public void setManagerId(Integer managerId) { this.managerId = managerId; }

  public String getSpanOfControl() { return spanOfControl; }
  public void setSpanOfControl(String spanOfControl) { this.spanOfControl = spanOfControl; }

  public Boolean getIsHrManager() { return isHrManager; }
  public void setIsHrManager(Boolean isHrManager) { this.isHrManager = isHrManager; }

  public Integer getLevel() { return level; }
  public void setLevel(Integer level) { this.level = level; }

  public String getManagerName() { return managerName; }
  public void setManagerName(String managerName) { this.managerName = managerName; }
}
// [
//   {
//     "Manager_Id": 101,
//     "Password_Hash": "Mngr@101Pass!",
//     "Span_Of_Control": "Engineering",
//     "Is_Hr_Manager": false,
//     "Level": 3
//   },
//   {
//     "Manager_Id": 102,
//     "Password_Hash": "Mngr@102Pass!",
//     "Span_Of_Control": "Operations",
//     "Is_Hr_Manager": false,
//     "Level": 2
//   },
//   {
//     "Manager_Id": 103,
//     "Password_Hash": "HrMngr@103Pass!",
//     "Span_Of_Control": "Engineering",
//     "Is_Hr_Manager": false,
//     "Level": 4
//   },
//   {
//     "Manager_Id": 104,
//     "Password_Hash": "Mngr@104Pass!",
//     "Span_Of_Control": "Finance",
//     "Is_Hr_Manager": false,
//     "Level": 1
//   }
//   {
//     "Manager_Id": 105,
//     "Password_Hash": "Mngr@105Pass!",
//     "Span_Of_Control": "Engineering",
//     "Is_Hr_Manager": false,
//     "Level": 1
//   }
//   {
//     "Manager_Id": 106,
//     "Password_Hash": "Mngr@106Pass!",
//     "Span_Of_Control": "Operations",
//     "Is_Hr_Manager": false,
//     "Level": 1
//   }
// ]

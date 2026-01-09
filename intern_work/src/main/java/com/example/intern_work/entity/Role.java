package com.example.intern_work.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;

@Entity
@Table(name = "Role")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Role {

  @Id
  @Column(name = "Access_ID")
  private Integer accessId;

  @Column(name = "Role_Name", nullable = false, length = 50)
  private String roleName;

  public Integer getAccessId() { return accessId; }
  public void setAccessId(Integer accessId) { this.accessId = accessId; }

  public String getRoleName() { return roleName; }
  public void setRoleName(String roleName) { this.roleName = roleName; }
}

package com.example.intern_work.controller;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import com.example.intern_work.entity.Manager;
import com.example.intern_work.entity.Employee;
import com.example.intern_work.service.ManagerService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/managers")
public class ManagerController {

  private final ManagerService service;
  private final PasswordEncoder passwordEncoder;

  public ManagerController(ManagerService service,PasswordEncoder passwordEncoder) {
    this.service = service;
    this.passwordEncoder = passwordEncoder; 
  }
  
@GetMapping("/employee/{managerId}")
public List<Employee> getEmployee(@PathVariable Integer managerId){
  return service.getEmployee(managerId);
}

  @GetMapping
  public List<Manager> getAll() {
    return service.getAll();
  }

  @GetMapping("/{ManagerId}")
  public Manager getById(@PathVariable Integer ManagerId) {
    return service.getById(ManagerId);
  }

  @PostMapping
  public Manager create(@RequestBody Manager m) {
    return service.createManager(m);
  }

  @PostMapping("/login")
   public ResponseEntity<Boolean> login(@RequestBody Map<String, Object> body){
     Object managerIdObj = body.get("username");
     Object passwordObj = body.get("password");
     if(managerIdObj==null || passwordObj==null){
       return ResponseEntity.ok(false);
     }
      Integer managerId= (Integer) managerIdObj;
      String password= (String) passwordObj;
      Manager manager=service.getById(managerId);
      if(manager==null){
        return ResponseEntity.ok(false);
      }
      boolean ok=passwordEncoder.matches(password,manager.getPassword_hash());
      return ResponseEntity.ok(ok);
   }
 
}

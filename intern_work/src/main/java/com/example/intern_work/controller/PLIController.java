package com.example.intern_work.controller;

import com.example.intern_work.service.PLIService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/pli")
public class PLIController {

    private final PLIService pliService;

    public PLIController(PLIService pliService) {
        this.pliService = pliService;
    }
    @GetMapping("/{managerId}")
    public ResponseEntity<?> getPli(@PathVariable Integer managerId) {
        return ResponseEntity.ok(pliService.getPli(managerId));
    }
    @GetMapping("/empIds/{managerId}")
    public ResponseEntity<?> getEmpIds(@PathVariable Integer managerId){
    return ResponseEntity.ok(pliService.getEmpIds(managerId));
    }
    @GetMapping("/existing_empIds/{managerId}")
    public ResponseEntity<?> getExistingEmpIds(@PathVariable Integer managerId){
    return ResponseEntity.ok(pliService.getExistingEmpIds(managerId));
    }
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<?> getEmpPLI(@PathVariable Integer employeeId){
    return ResponseEntity.ok(pliService.getEmpPLI(employeeId));
    }
}

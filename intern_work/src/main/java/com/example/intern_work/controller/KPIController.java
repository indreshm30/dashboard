package com.example.intern_work.controller;

import com.example.intern_work.entity.KPI;
import com.example.intern_work.service.KPIService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kpis")
@CrossOrigin(origins = "*")
public class KPIController {

    private final KPIService kpiService;

    public KPIController(KPIService kpiService) {
        this.kpiService = kpiService;
    }

  
    @GetMapping
    public ResponseEntity<List<KPI>> getAll() {
        return ResponseEntity.ok(kpiService.getAllKpis());
    }

 
    @GetMapping("/{kpiId}")
    public ResponseEntity<KPI> getById(@PathVariable Integer kpiId) {
        return ResponseEntity.ok(kpiService.getKpiById(kpiId));
    }

    @GetMapping("/employee/{empId}")
    public ResponseEntity<List<KPI>> getByEmpId(@PathVariable Integer empId) {
        return ResponseEntity.ok(kpiService.getKpisByEmpId(empId));
    }

   
    @PostMapping
    public ResponseEntity<KPI> create(@RequestBody KPI kpi) {
        KPI saved = kpiService.createKpi(kpi);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PostMapping("/bulk")
    public ResponseEntity<List<KPI>> createBulk(@RequestBody List<KPI> kpis) {
        List<KPI> saved = kpiService.createKpis(kpis);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

     @PutMapping("/emp/{empId}/quarter/{quarter}/name/{kpiName}")
  public ResponseEntity<KPI> upsert(
      @PathVariable Integer empId,
      @PathVariable String quarter,
      @PathVariable String kpiName,
      @RequestBody KPI body
  ) {
    return ResponseEntity.ok(kpiService.upsert(empId, quarter, kpiName, body));
  }
}

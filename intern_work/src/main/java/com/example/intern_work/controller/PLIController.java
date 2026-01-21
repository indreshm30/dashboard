// package com.example.intern_work.controller;

// import com.example.intern_work.service.PLIService;
// import org.springframework.http.ResponseEntity;
// import org.springframework.web.bind.annotation.*;

// @RestController
// @RequestMapping("/api/pli/{managerId}")
// public class PLIController {

//     private final PLIService pliService;

//     public PLIController(PLIService pliService) {
//         this.pliService = pliService;
//     }
//     @GetMapping
//     public ResponseEntity<?> getPli(@PathVariable Integer managerId) {
//         return ResponseEntity.ok(pliService.getPli(managerId));
//     }
// }

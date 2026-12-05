package com.example.demo.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.MaintenanceEntity;
import com.example.demo.Service.MaintenanceRequestService;

@RestController
@RequestMapping("/api/maintenance-requests")
@CrossOrigin(origins ="*")
public class MaintenanceRequestController {

    private final MaintenanceRequestService service;

    public MaintenanceRequestController(MaintenanceRequestService service) {
        this.service = service;
    }

    // POST - Add request
    @PostMapping
    public MaintenanceEntity addRequest(@RequestBody MaintenanceEntity request) {
        return service.addRequest(request);
    }

    // GET - Get all requests
    @GetMapping
    public List<MaintenanceEntity> getAllRequests() {
        return service.getAllRequests();
    }

    // GET - Get by ID
    @GetMapping("/{id}")
    public MaintenanceEntity getRequestById(@PathVariable Long id) {
        return service.getRequestById(id);
    }

    // PUT - Update request
    @PutMapping("/{id}")
    public MaintenanceEntity updateRequest(
            @PathVariable Long id,
            @RequestBody MaintenanceEntity request) {

        return service.updateRequest(id, request);
    }

    // DELETE - Delete request
    @DeleteMapping("/{id}")
    public String deleteRequest(@PathVariable Long id) {
        service.deleteRequest(id);
        return "Maintenance request deleted successfully";
    }
}
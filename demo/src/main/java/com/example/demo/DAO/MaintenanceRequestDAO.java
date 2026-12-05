package com.example.demo.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.demo.Model.MaintenanceEntity;
import com.example.demo.Repository.MaintenanceRepository;

@Component
public class MaintenanceRequestDAO {

    private final MaintenanceRepository repository;

    public MaintenanceRequestDAO(MaintenanceRepository repository) {
        this.repository = repository;
    }

    // Insert request
    public MaintenanceEntity saveRequest(MaintenanceEntity request) {
        return repository.save(request);
    }

    // Get all requests
    public List<MaintenanceEntity> getAllRequests() {
        return repository.findAll();
    }

    // Get request by ID
    public MaintenanceEntity getRequestById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    // Update request
    public MaintenanceEntity updateRequest(Long id, MaintenanceEntity request) {

        MaintenanceEntity oldData = repository.findById(id).orElseThrow();

        oldData.setConsumerName(request.getConsumerName());
        oldData.setConsumerNumber(request.getConsumerNumber());
        oldData.setIssueType(request.getIssueType());
        oldData.setIssueDescription(request.getIssueDescription());
        oldData.setServiceArea(request.getServiceArea());
        oldData.setRequestStatus(request.getRequestStatus());
        oldData.setSubmittedDate(request.getSubmittedDate());

        return repository.save(oldData);
    }

    // Delete request
    public void deleteRequest(Long id) {
        repository.deleteById(id);
    }
}
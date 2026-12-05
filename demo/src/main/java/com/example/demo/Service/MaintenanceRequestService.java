package com.example.demo.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.demo.DAO.MaintenanceRequestDAO;
import com.example.demo.Model.MaintenanceEntity;

@Service
public class MaintenanceRequestService {

    private final MaintenanceRequestDAO dao;

    public MaintenanceRequestService(MaintenanceRequestDAO dao) {
        this.dao = dao;
    }

    // Add request
    public MaintenanceEntity addRequest(MaintenanceEntity request) {
        return dao.saveRequest(request);
    }

    // Get all requests
    public List<MaintenanceEntity> getAllRequests() {
        return dao.getAllRequests();
    }

    // Get request by ID
    public MaintenanceEntity getRequestById(Long id) {
        return dao.getRequestById(id);
    }

    // Update request
    public MaintenanceEntity updateRequest(Long id, MaintenanceEntity request) {
        return dao.updateRequest(id, request);
    }

    // Delete request
    public void deleteRequest(Long id) {
        dao.deleteRequest(id);
    }
}
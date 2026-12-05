package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Model.MaintenanceEntity;

public interface MaintenanceRepository
        extends JpaRepository<MaintenanceEntity, Long> {

}
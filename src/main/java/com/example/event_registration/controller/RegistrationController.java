package com.example.event_registration.controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

import com.example.event_registration.Registration;
import com.example.event_registration.service.RegistrationService;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "*")
public class RegistrationController {
     private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    // Register a new student
    @PostMapping
    public Registration createRegistration(@RequestBody Registration registration) {
        return registrationService.saveRegistration(registration);
    }

    // Get all registrations
    @GetMapping
    public List<Registration> getAllRegistrations() {
        return registrationService.getAllRegistrations();
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteRegistration(@PathVariable Long id) {
    
        registrationService.deleteRegistration(id);
    
        return ResponseEntity.noContent().build();
    }
}

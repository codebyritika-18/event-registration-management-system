package com.example.event_registration.service;


import org.springframework.stereotype.Service;
import com.example.event_registration.Registration;
import com.example.event_registration.repository.RegistrationRepository;

import java.util.List;

@Service
public class RegistrationService {
     private final RegistrationRepository registrationRepository;

    public RegistrationService(RegistrationRepository registrationRepository) {
        this.registrationRepository = registrationRepository;
    }

    public Registration saveRegistration(Registration registration) {
        return registrationRepository.save(registration);
    }

    public List<Registration> getAllRegistrations() {
        return registrationRepository.findAll();
    }
    //delete a registration from MySQL.
    public void deleteRegistration(Long id) {
    registrationRepository.deleteById(id);
}
}

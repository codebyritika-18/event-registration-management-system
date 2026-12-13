package com.example.event_registration.repository;


import org.springframework.data.jpa.repository.JpaRepository;
import com.example.event_registration.Registration;


public interface RegistrationRepository
        extends JpaRepository<Registration, Long> {

}

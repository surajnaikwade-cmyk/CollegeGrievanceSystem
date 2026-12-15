
package com.college.grievance.config;

import com.college.grievance.entity.User;
import com.college.grievance.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner createDefaultUsers(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (!userRepository.existsByEmail("student01")) {
                User student = new User(
                    "Student",
                    "student01",
                    passwordEncoder.encode("student123"),
                    "STUDENT",
                    "Computer Applications"
                );
                userRepository.save(student);
                System.out.println("Student account created");
            }

            if (!userRepository.existsByEmail("staff01")) {
                User staff = new User(
                    "Staff",
                    "staff01",
                    passwordEncoder.encode("staff123"),
                    "STAFF",
                    "Computer Applications"
                );
                userRepository.save(staff);
                System.out.println("Staff account created");
            }

            if (!userRepository.existsByEmail("admin")) {
                User admin = new User(
                    "Administrator",
                    "admin",
                    passwordEncoder.encode("admin123"),
                    "ADMIN",
                    "Administration"
                );
                userRepository.save(admin);
                System.out.println("Admin account created");
            }
        };
    }
}


package com.college.grievance.controller;

import com.college.grievance.entity.User;
import com.college.grievance.repository.UserRepository;
import com.college.grievance.repository.ComplaintRepository;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/student/dashboard")
@CrossOrigin(origins = "*")
public class StudentDashboardController {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public StudentDashboardController(
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/statistics")
    @PreAuthorize("hasRole('STUDENT')")
    public Map<String, Long> getDashboardStatistics(
            Authentication authentication) {

        User student = userRepository.findByEmail(
                authentication.getName()
        ).orElseThrow(() ->
                new RuntimeException("Student not found"));

        Long studentId = student.getId();

        return Map.of(
                "totalComplaints",
                complaintRepository.countByStudentId(studentId),

                "submittedComplaints",
                complaintRepository.countByStudentIdAndStatus(
                        studentId, "SUBMITTED"),

                "assignedComplaints",
                complaintRepository.countByStudentIdAndStatus(
                        studentId, "ASSIGNED"),

                "inProgressComplaints",
                complaintRepository.countByStudentIdAndStatus(
                        studentId, "IN_PROGRESS"),

                "resolvedComplaints",
                complaintRepository.countByStudentIdAndStatus(
                        studentId, "RESOLVED")
        );
    }
}

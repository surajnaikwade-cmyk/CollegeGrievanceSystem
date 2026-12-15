
package com.college.grievance.controller;

import com.college.grievance.dto.ComplaintRequest;
import com.college.grievance.entity.Complaint;
import com.college.grievance.entity.User;
import com.college.grievance.repository.UserRepository;
import com.college.grievance.service.ComplaintService;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;
    private final UserRepository userRepository;

    public ComplaintController(
            ComplaintService complaintService,
            UserRepository userRepository) {

        this.complaintService = complaintService;
        this.userRepository = userRepository;
    }

    // STUDENT: Submit complaint
    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public Complaint submitComplaint(
            @RequestBody ComplaintRequest request,
            Authentication authentication) {

        return complaintService.submitComplaint(
                request, authentication.getName());
    }

    // STUDENT: View own complaints
    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public List<Complaint> getMyComplaints(
            Authentication authentication) {

        User student = userRepository.findByEmail(
                authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));

        return complaintService.getComplaintsByStudent(
                student.getId());
    }

    // ADMIN: View all complaints
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Complaint> getAllComplaints() {

        return complaintService.getAllComplaints();
    }

    // ADMIN: View complaints by student
    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Complaint> getComplaintsByStudent(
            @PathVariable Long studentId) {

        return complaintService.getComplaintsByStudent(studentId);
    }

    // ADMIN: View complaints by status
    @GetMapping("/status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Complaint> getComplaintsByStatus(
            @PathVariable String status) {

        return complaintService.getComplaintsByStatus(status);
    }

    // ADMIN: View individual complaint
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Complaint getComplaintById(@PathVariable Long id) {

        return complaintService.getComplaintById(id);
    }

    // ADMIN: Delete complaint
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String deleteComplaint(@PathVariable Long id) {

        complaintService.deleteComplaint(id);

        return "Complaint deleted successfully";
    }
}

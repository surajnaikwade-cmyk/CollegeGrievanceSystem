
package com.college.grievance.controller;

import com.college.grievance.entity.Assignment;
import com.college.grievance.service.AssignmentService;

import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "*")
public class AssignmentController {

    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    // Only Admin can assign complaints to staff
    @PostMapping("/{complaintId}/staff/{staffId}")
    @PreAuthorize("hasRole('ADMIN')")
    public Assignment assignComplaint(
            @PathVariable Long complaintId,
            @PathVariable Long staffId) {

        return assignmentService.assignComplaint(complaintId, staffId);
    }

    // Only Admin can view all assignments
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Assignment> getAllAssignments() {
        return assignmentService.getAllAssignments();
    }

    // Only Admin can search assignments by staff ID for now
    @GetMapping("/staff/{staffId}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Assignment> getAssignmentsByStaff(
            @PathVariable Long staffId) {

        return assignmentService.getAssignmentsByStaff(staffId);
    }

    // Only Admin can view assignments by complaint
    @GetMapping("/complaint/{complaintId}")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Assignment> getAssignmentsByComplaint(
            @PathVariable Long complaintId) {

        return assignmentService.getAssignmentsByComplaint(complaintId);
    }
}

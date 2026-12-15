
package com.college.grievance.controller;

import com.college.grievance.entity.ComplaintStatusLog;
import com.college.grievance.service.ComplaintStatusLogService;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaint-status")
@CrossOrigin(origins = "*")
public class ComplaintStatusLogController {

    private final ComplaintStatusLogService statusLogService;

    public ComplaintStatusLogController(
            ComplaintStatusLogService statusLogService) {
        this.statusLogService = statusLogService;
    }

    // Only STAFF can update complaint status
    @PreAuthorize("hasRole('STAFF')")
    @PutMapping("/{complaintId}")
    public ComplaintStatusLog updateStatus(
            @PathVariable Long complaintId,
            @RequestParam String status,
            @RequestParam(required = false) String note,
            Authentication authentication) {

        String email = authentication.getName();

        return statusLogService.updateComplaintStatus(
                complaintId, email, status, note);
    }

    // View complaint status history
    @GetMapping("/{complaintId}")
    public List<ComplaintStatusLog> getComplaintHistory(
            @PathVariable Long complaintId,
            Authentication authentication) {

        String email = authentication.getName();

        String role = authentication.getAuthorities()
                .stream()
                .findFirst()
                .map(authority -> authority.getAuthority())
                .orElse("");

        return statusLogService.getComplaintHistory(
                complaintId, email, role);
    }
}

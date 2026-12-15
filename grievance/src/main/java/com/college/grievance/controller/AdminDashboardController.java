
package com.college.grievance.controller;

import com.college.grievance.service.ComplaintService;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin(origins = "*")
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    private final ComplaintService complaintService;

    public AdminDashboardController(
            ComplaintService complaintService) {

        this.complaintService = complaintService;
    }

    // ADMIN DASHBOARD STATISTICS
    @GetMapping("/statistics")
    public Map<String, Long> getDashboardStatistics() {

        return Map.of(
                "totalComplaints",
                complaintService.getTotalComplaints(),

                "submittedComplaints",
                complaintService.getSubmittedComplaints(),

                "assignedComplaints",
                complaintService.getAssignedComplaints(),

                "inProgressComplaints",
                complaintService.getInProgressComplaints(),

                "resolvedComplaints",
                complaintService.getResolvedComplaints()
        );
    }

    // ADMIN ANALYTICS
    @GetMapping("/analytics")
    public Map<String, Object> getAnalytics() {

        return complaintService.getAnalytics();
    }
}

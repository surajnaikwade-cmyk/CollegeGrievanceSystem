
package com.college.grievance.controller;

import com.college.grievance.service.ComplaintService;
import com.college.grievance.dto.StaffComplaintResponse;
import com.college.grievance.dto.UpdateComplaintStatusRequest;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/staff/dashboard")
@CrossOrigin(origins = "*")
@PreAuthorize("hasRole('STAFF')")
public class StaffDashboardController {

    private final ComplaintService complaintService;

    public StaffDashboardController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    // All staff members can see overall complaint statistics
    @GetMapping("/statistics")
    public Map<String, Long> getDashboardStatistics(
            Authentication authentication) {

        String email = authentication.getName();

        return Map.of(
                "totalAssignedComplaints",
                complaintService.getAssignedComplaintsByStaff(email),

                "inProgressComplaints",
                complaintService.getInProgressComplaintsByStaff(email),

                "resolvedComplaints",
                complaintService.getResolvedComplaintsByStaff(email)
        );
    }

    // All staff members can see all complaints
    @GetMapping("/complaints")
    public List<StaffComplaintResponse> getAssignedComplaints(
            Authentication authentication) {

        return complaintService.getAssignedComplaintsForStaff(
                authentication.getName());
    }

    // Any staff member can update a complaint
    @PutMapping("/complaints/{complaintId}/status")
    public StaffComplaintResponse updateComplaintStatus(
            @PathVariable Long complaintId,
            @RequestBody UpdateComplaintStatusRequest request,
            Authentication authentication) {

        return complaintService.updateStaffComplaintStatus(
                complaintId,
                request,
                authentication.getName());
    }
}


package com.college.grievance.service;

import com.college.grievance.entity.Assignment;
import com.college.grievance.entity.Complaint;
import com.college.grievance.entity.ComplaintStatusLog;
import com.college.grievance.entity.User;

import com.college.grievance.repository.AssignmentRepository;
import com.college.grievance.repository.ComplaintRepository;
import com.college.grievance.repository.ComplaintStatusLogRepository;
import com.college.grievance.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
public class ComplaintStatusLogService {

    private final ComplaintStatusLogRepository logRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final AssignmentRepository assignmentRepository;

    public ComplaintStatusLogService(
            ComplaintStatusLogRepository logRepository,
            ComplaintRepository complaintRepository,
            UserRepository userRepository,
            AssignmentRepository assignmentRepository) {

        this.logRepository = logRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.assignmentRepository = assignmentRepository;
    }

    // Update complaint status by assigned staff
    @Transactional
    public ComplaintStatusLog updateComplaintStatus(
            Long complaintId, String email, String status, String note) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        // Only STAFF can update complaint status
        if (!"STAFF".equalsIgnoreCase(user.getRole())) {
            throw new RuntimeException(
                    "Only staff members can update complaint status");
        }

        // Check whether this staff member is assigned to the complaint
        List<Assignment> assignments =
                assignmentRepository.findByComplaintId(complaintId);

        boolean assignedToStaff = assignments.stream()
                .anyMatch(a -> a.getStaff().getId().equals(user.getId()));

        if (!assignedToStaff) {
            throw new RuntimeException(
                    "You are not assigned to this complaint");
        }

        String newStatus = status.toUpperCase(Locale.ROOT);

        // Allow only valid status transitions
        if ("IN_PROGRESS".equals(newStatus)
                && "ASSIGNED".equals(complaint.getStatus())) {

            // Valid transition

        } else if ("RESOLVED".equals(newStatus)
                && "IN_PROGRESS".equals(complaint.getStatus())) {

            // Valid transition

        } else {
            throw new RuntimeException(
                    "Invalid status update. Current status: "
                            + complaint.getStatus());
        }

        complaint.setStatus(newStatus);
        complaintRepository.save(complaint);

        ComplaintStatusLog log = new ComplaintStatusLog();
        log.setComplaint(complaint);
        log.setUpdatedBy(user);
        log.setStatus(newStatus);
        log.setNote(note);

        return logRepository.save(log);
    }

    // View complaint history with access verification
    public List<ComplaintStatusLog> getComplaintHistory(
            Long complaintId, String email, String role) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        boolean hasAccess = false;

        if ("ROLE_ADMIN".equals(role)) {
            hasAccess = true;
        }

        if ("ROLE_STUDENT".equals(role)
                && complaint.getStudent() != null
                && complaint.getStudent().getId().equals(user.getId())) {
            hasAccess = true;
        }

        if ("ROLE_STAFF".equals(role)) {
            List<Assignment> assignments =
                    assignmentRepository.findByComplaintId(complaintId);

            hasAccess = assignments.stream()
                    .anyMatch(a ->
                            a.getStaff().getId().equals(user.getId()));
        }

        if (!hasAccess) {
            throw new RuntimeException(
                    "You are not allowed to view this complaint history");
        }

        return logRepository.findByComplaintIdOrderByUpdatedAtDesc(
                complaintId);
    }
}

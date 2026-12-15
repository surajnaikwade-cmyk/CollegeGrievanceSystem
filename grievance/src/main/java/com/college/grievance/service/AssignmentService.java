
package com.college.grievance.service;

import com.college.grievance.entity.Assignment;
import com.college.grievance.entity.Complaint;
import com.college.grievance.entity.User;

import com.college.grievance.repository.AssignmentRepository;
import com.college.grievance.repository.ComplaintRepository;
import com.college.grievance.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;

@Service
public class AssignmentService {

    private final AssignmentRepository assignmentRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public AssignmentService(
            AssignmentRepository assignmentRepository,
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.assignmentRepository = assignmentRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    // AUTOMATIC ASSIGNMENT
    @Transactional
    public Assignment autoAssignComplaint(Complaint complaint) {

        if (complaint == null || complaint.getId() == null) {
            throw new RuntimeException(
                    "Complaint must be saved before assignment");
        }

        // Prevent duplicate assignment
        if (assignmentRepository.existsByComplaintId(
                complaint.getId())) {

            throw new RuntimeException(
                    "Complaint is already assigned");
        }

        // Get all staff members
        List<User> staffMembers =
                userRepository.findByRoleIgnoreCase("STAFF");

        if (staffMembers.isEmpty()) {
            throw new RuntimeException(
                    "No staff members available");
        }

        // Select staff member with the fewest assignments.
        // If equal, select the staff member with the lowest ID.
        User selectedStaff = staffMembers.stream()
                .min(
                    Comparator.comparingLong(
                        (User staff) ->
                            assignmentRepository.countByStaff_Id(
                                    staff.getId()
                            )
                    ).thenComparing(User::getId)
                )
                .orElseThrow(() ->
                        new RuntimeException(
                                "Unable to select staff member"));

        // Create assignment
        Assignment assignment = new Assignment();

        assignment.setComplaint(complaint);
        assignment.setStaff(selectedStaff);
        assignment.setRemarks(
                "Automatically assigned based on staff workload");

        // Update complaint status
        complaint.setStatus("ASSIGNED");

        complaintRepository.save(complaint);

        // Save assignment
        Assignment savedAssignment =
                assignmentRepository.save(assignment);

        System.out.println(
                "AUTOMATIC ASSIGNMENT SUCCESSFUL"
        );

        System.out.println(
                "Complaint ID: " + complaint.getId()
        );

        System.out.println(
                "Assigned Staff: " + selectedStaff.getEmail()
        );

        return savedAssignment;
    }

    // EXISTING MANUAL ASSIGNMENT
    @Transactional
    public Assignment assignComplaint(
            Long complaintId, Long staffId) {

        Complaint complaint = complaintRepository
                .findById(complaintId)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));

        User staff = userRepository.findById(staffId)
                .orElseThrow(() ->
                        new RuntimeException("Staff not found"));

        if (!"STAFF".equalsIgnoreCase(staff.getRole())) {
            throw new RuntimeException(
                    "Selected user is not a staff member");
        }

        if (assignmentRepository.existsByComplaintId(complaintId)) {
            throw new RuntimeException(
                    "Complaint is already assigned");
        }

        Assignment assignment = new Assignment();

        assignment.setComplaint(complaint);
        assignment.setStaff(staff);
        assignment.setRemarks("Complaint assigned to staff");

        complaint.setStatus("ASSIGNED");

        complaintRepository.save(complaint);

        return assignmentRepository.save(assignment);
    }

    // Get all assignments
    public List<Assignment> getAllAssignments() {
        return assignmentRepository.findAll();
    }

    // Get assignments by staff ID
    public List<Assignment> getAssignmentsByStaff(Long staffId) {
        return assignmentRepository.findByStaffId(staffId);
    }

    // Get assignments by complaint ID
    public List<Assignment> getAssignmentsByComplaint(
            Long complaintId) {

        return assignmentRepository.findByComplaintId(complaintId);
    }
}

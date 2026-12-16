
package com.college.grievance.service;

import com.college.grievance.entity.Complaint;
import com.college.grievance.entity.Assignment;
import com.college.grievance.entity.User;
import com.college.grievance.entity.Department;

import com.college.grievance.dto.ComplaintRequest;
import com.college.grievance.dto.StaffComplaintResponse;
import com.college.grievance.dto.UpdateComplaintStatusRequest;

import com.college.grievance.repository.ComplaintRepository;
import com.college.grievance.repository.AssignmentRepository;
import com.college.grievance.repository.UserRepository;
import com.college.grievance.repository.DepartmentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final AssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final AssignmentService assignmentService;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            AssignmentRepository assignmentRepository,
            UserRepository userRepository,
            DepartmentRepository departmentRepository,
            AssignmentService assignmentService) {

        this.complaintRepository = complaintRepository;
        this.assignmentRepository = assignmentRepository;
        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
        this.assignmentService = assignmentService;
    }

    // ==========================================
    // STUDENT: SUBMIT COMPLAINT
    // ==========================================

    @Transactional
    public Complaint submitComplaint(
            ComplaintRequest request,
            String email) {

        User student = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Student not found"));

        if (request.getTitle() == null ||
                request.getTitle().isBlank()) {
            throw new RuntimeException("Complaint title is required");
        }

        if (request.getDescription() == null ||
                request.getDescription().isBlank()) {
            throw new RuntimeException("Complaint description is required");
        }

        Complaint complaint = new Complaint();

        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());

        if (request.getDepartment() == null ||
                request.getDepartment().isBlank()) {
            throw new RuntimeException("Department is required");
        }

        Department department =
                departmentRepository.findByName(request.getDepartment())
                        .orElseThrow(() ->
                                new RuntimeException("Department not found"));

        complaint.setDepartment(department);

        complaint.setLocation(request.getLocation());
        complaint.setImage(request.getImage());
        complaint.setStatus("SUBMITTED");
        complaint.setStudent(student);

        Complaint savedComplaint =
            complaintRepository.save(complaint);

        System.out.println(
                "Complaint submitted successfully. ID: "
                        + savedComplaint.getId()
        );

        return savedComplaint;
    }

    // ==========================================
    // GENERAL COMPLAINT METHODS
    // ==========================================

    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    public List<Complaint> getComplaintsByStudent(Long studentId) {

        return complaintRepository.findAll().stream()
                .filter(c -> c.getStudent() != null)
                .filter(c -> c.getStudent().getId().equals(studentId))
                .toList();
    }

    public List<Complaint> getComplaintsByStatus(String status) {

        return complaintRepository.findAll().stream()
                .filter(c -> c.getStatus() != null)
                .filter(c -> status.equalsIgnoreCase(c.getStatus()))
                .toList();
    }

    public Complaint getComplaintById(Long id) {

        return complaintRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));
    }

    @Transactional
    public void deleteComplaint(Long id) {

        Complaint complaint = getComplaintById(id);

        complaintRepository.delete(complaint);
    }

    // ==========================================
    // ADMIN: COMPLAINT STATISTICS
    // ==========================================

    public long getTotalComplaints() {
        return complaintRepository.count();
    }

    public long getSubmittedComplaints() {
        return countComplaintsByStatus("SUBMITTED");
    }

    public long getAssignedComplaints() {
        return countComplaintsByStatus("ASSIGNED");
    }

    public long getInProgressComplaints() {
        return countComplaintsByStatus("IN_PROGRESS");
    }

    public long getResolvedComplaints() {
        return countComplaintsByStatus("RESOLVED");
    }

    private long countComplaintsByStatus(String status) {

        return complaintRepository.findAll().stream()
                .filter(c -> c.getStatus() != null)
                .filter(c -> status.equalsIgnoreCase(c.getStatus()))
                .count();
    }

    // ==========================================
    // ADMIN: ANALYTICS
    // ==========================================

    public Map<String, Object> getAnalytics() {

        List<Complaint> complaints = complaintRepository.findAll();

        Map<String, Long> categoryAnalysis = new LinkedHashMap<>();

        Map<String, Long> statusAnalysis = new LinkedHashMap<>();

        statusAnalysis.put("SUBMITTED", 0L);
        statusAnalysis.put("ASSIGNED", 0L);
        statusAnalysis.put("IN_PROGRESS", 0L);
        statusAnalysis.put("RESOLVED", 0L);

        for (Complaint complaint : complaints) {

            // Category analysis
            String category = complaint.getCategory();

            if (category == null || category.isBlank()) {
                category = "Uncategorized";
            }

            categoryAnalysis.put(
                    category,
                    categoryAnalysis.getOrDefault(category, 0L) + 1
            );

            // Status analysis
            String status = complaint.getStatus();

            if (status != null) {

                status = status.toUpperCase();

                statusAnalysis.put(
                        status,
                        statusAnalysis.getOrDefault(status, 0L) + 1
                );
            }
        }

        long total = complaints.size();

        long submitted = statusAnalysis.get("SUBMITTED");
        long assigned = statusAnalysis.get("ASSIGNED");
        long inProgress = statusAnalysis.get("IN_PROGRESS");
        long resolved = statusAnalysis.get("RESOLVED");

        long pending = submitted + assigned;

        double resolutionRate = total == 0
                ? 0.0
                : Math.round((resolved * 10000.0) / total) / 100.0;

        Map<String, Object> analytics = new LinkedHashMap<>();

        analytics.put("totalComplaints", total);
        analytics.put("submittedComplaints", submitted);
        analytics.put("assignedComplaints", assigned);
        analytics.put("inProgressComplaints", inProgress);
        analytics.put("resolvedComplaints", resolved);
        analytics.put("pendingComplaints", pending);
        analytics.put("resolutionRate", resolutionRate);
        analytics.put("categoryAnalysis", categoryAnalysis);
        analytics.put("statusAnalysis", statusAnalysis);

        return analytics;
    }

    // ==========================================
    // STAFF: OVERALL STATISTICS
    // All staff see the same complaint statistics
    // ==========================================

    public long getAssignedComplaintsByStaff(String email) {

        return assignmentRepository.findAll().stream()
                .filter(a -> a.getComplaint() != null)
                .map(a -> a.getComplaint().getId())
                .distinct()
                .count();
    }

    public long getInProgressComplaintsByStaff(String email) {

        return countComplaintsByStatus("IN_PROGRESS");
    }

    public long getResolvedComplaintsByStaff(String email) {

        return countComplaintsByStatus("RESOLVED");
    }

    // ==========================================
    // STAFF: VIEW ALL ASSIGNED COMPLAINTS
    // Every staff member can see all complaints
    // ==========================================

        @Transactional(readOnly = true)
    public List<StaffComplaintResponse> getAssignedComplaintsForStaff(
            String email) {

        return assignmentRepository.findAll().stream()

                .filter(a -> a.getComplaint() != null)

                .filter(a -> a.getStaff() != null)

                .filter(a -> a.getStaff().getEmail()
                        .equalsIgnoreCase(email))

                .sorted(Comparator.comparing(
                        Assignment::getAssignedAt,
                        Comparator.nullsLast(
                                Comparator.reverseOrder()
                        )
                ))

                .map(this::convertToStaffResponse)

                .toList();
    }

    // ==========================================
    // STAFF: UPDATE COMPLAINT STATUS
    // Any staff member can update any assigned complaint
    // ==========================================

    @Transactional
    public StaffComplaintResponse updateStaffComplaintStatus(
            Long complaintId,
            UpdateComplaintStatusRequest request,
            String email) {

        if (request == null || request.getStatus() == null ||
                request.getStatus().isBlank()) {

            throw new RuntimeException("Status is required");
        }

        String newStatus =
                request.getStatus().trim().toUpperCase();

        if (!newStatus.equals("IN_PROGRESS") &&
                !newStatus.equals("RESOLVED")) {

            throw new RuntimeException(
                    "Only IN_PROGRESS and RESOLVED statuses are allowed"
            );
        }

        // Find complaint
        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));

        // Do not update an already resolved complaint
        if ("RESOLVED".equalsIgnoreCase(complaint.getStatus())) {

            throw new RuntimeException(
                    "This complaint is already resolved"
            );
        }

        // Find its assignment without checking staff email
        Assignment assignment = assignmentRepository.findAll().stream()

            .filter(a -> a.getComplaint() != null)

            .filter(a -> a.getComplaint().getId().equals(complaintId))

            .filter(a -> a.getStaff() != null)

            .filter(a -> a.getStaff().getEmail()
                    .equalsIgnoreCase(email))

            .findFirst()

            .orElseThrow(() ->
                    new RuntimeException(
                            "You are not authorized to update this complaint"
                    ));

        // Update complaint status
        complaint.setStatus(newStatus);

        // Update staff remarks
        if (request.getRemarks() != null) {
            assignment.setRemarks(request.getRemarks());
        }

        complaintRepository.save(complaint);

        assignmentRepository.save(assignment);

        System.out.println(
                "Complaint " + complaintId
                        + " updated to " + newStatus
                        + " by staff " + email
        );

        return convertToStaffResponse(assignment);
    }

    // ==========================================
    // CONVERT ASSIGNMENT TO STAFF RESPONSE DTO
    // ==========================================

    private StaffComplaintResponse convertToStaffResponse(
            Assignment assignment) {

        Complaint complaint = assignment.getComplaint();

        User student = complaint.getStudent();

        StaffComplaintResponse response =
                new StaffComplaintResponse();

        response.setAssignmentId(assignment.getId());

        response.setComplaintId(complaint.getId());

        response.setTitle(complaint.getTitle());

        response.setDescription(complaint.getDescription());

        response.setCategory(complaint.getCategory());

        response.setLocation(complaint.getLocation());

        response.setImage(complaint.getImage());

        response.setStatus(complaint.getStatus());

        response.setSubmittedAt(complaint.getSubmittedAt());

        if (student != null) {

            response.setStudentName(student.getName());

            response.setStudentId(student.getStudentId());

            response.setDepartment(student.getDepartment());
        }

        response.setAssignedAt(assignment.getAssignedAt());

        response.setRemarks(assignment.getRemarks());

        return response;
    }
}

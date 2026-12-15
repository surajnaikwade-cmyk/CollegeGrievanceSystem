
package com.college.grievance.repository;

import com.college.grievance.entity.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AssignmentRepository
        extends JpaRepository<Assignment, Long> {

    List<Assignment> findByStaffId(Long staffId);

    List<Assignment> findByComplaintId(Long complaintId);

    List<Assignment> findByStaffEmail(String email);

    // Count assignments for a staff member
    long countByStaff_Id(Long staffId);

    // Check whether a complaint is already assigned
    boolean existsByComplaintId(Long complaintId);
}

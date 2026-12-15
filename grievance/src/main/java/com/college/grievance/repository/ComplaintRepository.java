
package com.college.grievance.repository;

import com.college.grievance.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByStudentId(Long studentId);

    List<Complaint> findByStatus(String status);

    List<Complaint> findByDepartmentId(Long departmentId);

    long countByStatus(String status);

    // Student Dashboard statistics
    long countByStudentId(Long studentId);

    long countByStudentIdAndStatus(Long studentId, String status);
}

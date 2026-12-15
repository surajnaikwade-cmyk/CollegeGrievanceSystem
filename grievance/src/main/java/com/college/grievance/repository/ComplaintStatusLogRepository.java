
package com.college.grievance.repository;

import com.college.grievance.entity.ComplaintStatusLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ComplaintStatusLogRepository
        extends JpaRepository<ComplaintStatusLog, Long> {

    List<ComplaintStatusLog> findByComplaintIdOrderByUpdatedAtDesc(
            Long complaintId);
}

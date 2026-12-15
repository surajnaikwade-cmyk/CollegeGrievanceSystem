
package com.college.grievance.service;

import com.college.grievance.entity.User;
import com.college.grievance.entity.Complaint;
import com.college.grievance.entity.Assignment;
import com.college.grievance.repository.UserRepository;
import com.college.grievance.repository.ComplaintRepository;
import com.college.grievance.repository.AssignmentRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final ComplaintRepository complaintRepository;
    private final AssignmentRepository assignmentRepository;

    public UserService(
            UserRepository userRepository,
            ComplaintRepository complaintRepository,
            AssignmentRepository assignmentRepository) {

        this.userRepository = userRepository;
        this.complaintRepository = complaintRepository;
        this.assignmentRepository = assignmentRepository;
    }

    public User addUser(User user) {
        return userRepository.save(user);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    @Transactional
    public void deleteUser(Long id) {

        User user = userRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (user.getRole() == null ||
                !user.getRole().equalsIgnoreCase("STUDENT")) {
            throw new RuntimeException(
                    "Only student accounts can be deleted here."
            );
        }

        // Find all complaints belonging to this student
        List<Complaint> studentComplaints =
                complaintRepository.findAll()
                        .stream()
                        .filter(complaint ->
                                complaint.getStudent() != null &&
                                complaint.getStudent().getId().equals(id))
                        .toList();

        // Delete assignments linked to each complaint first
        for (Complaint complaint : studentComplaints) {

            List<Assignment> assignments =
                    assignmentRepository.findByComplaintId(
                            complaint.getId()
                    );

            assignmentRepository.deleteAll(assignments);
        }

        // Delete student's complaints
        complaintRepository.deleteAll(studentComplaints);

        // Finally delete student account
        userRepository.delete(user);
    }
}


package com.college.grievance.service;

import com.college.grievance.dto.RegisterRequest;
import com.college.grievance.dto.LoginRequest;
import com.college.grievance.dto.AuthResponse;
import com.college.grievance.entity.User;
import com.college.grievance.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    // ==========================================
    // STUDENT REGISTRATION
    // ==========================================

    public String register(RegisterRequest request) {

        if (request.getName() == null ||
                request.getName().isBlank()) {
            throw new RuntimeException("Please enter your name");
        }

        if (request.getStudentId() == null ||
                request.getStudentId().isBlank()) {
            throw new RuntimeException("Please enter your Student ID");
        }

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {
            throw new RuntimeException("Please enter your email");
        }

        if (request.getPassword() == null ||
                request.getPassword().length() < 6) {
            throw new RuntimeException(
                    "Password must contain at least 6 characters");
        }

        String email = request.getEmail().trim().toLowerCase();
        String studentId = request.getStudentId().trim();

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email is already registered");
        }

        if (userRepository.existsByStudentId(studentId)) {
            throw new RuntimeException("Student ID is already registered");
        }

        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);
        user.setStudentId(studentId);
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("STUDENT");

        user.setDepartment(
                request.getDepartment() == null
                        ? ""
                        : request.getDepartment().trim()
        );

        userRepository.save(user);

        return "Student registration successful";
    }

    // ==========================================
    // ADMIN: STAFF REGISTRATION
    // ==========================================

    public String registerStaff(RegisterRequest request) {

        if (request.getName() == null ||
                request.getName().isBlank()) {
            throw new RuntimeException("Please enter staff name");
        }

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {
            throw new RuntimeException("Please enter staff email");
        }

        if (request.getPassword() == null ||
                request.getPassword().length() < 6) {
            throw new RuntimeException(
                    "Password must contain at least 6 characters");
        }

        if (request.getDepartment() == null ||
                request.getDepartment().isBlank()) {
            throw new RuntimeException("Please select a department");
        }

        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new RuntimeException("Email is already registered");
        }

        User user = new User();

        user.setName(request.getName().trim());
        user.setEmail(email);

        if (request.getStudentId() != null &&
                !request.getStudentId().isBlank()) {

            String staffId = request.getStudentId().trim();

            if (userRepository.existsByStudentId(staffId)) {
                throw new RuntimeException("Staff ID is already registered");
            }

            user.setStudentId(staffId);
        }

        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("STAFF");
        user.setDepartment(request.getDepartment().trim());

        userRepository.save(user);

        return "Staff registration successful";
    }

    // ==========================================
    // LOGIN
    // ==========================================

    public AuthResponse login(LoginRequest request) {

        if (request.getEmail() == null ||
                request.getEmail().isBlank()) {
            throw new RuntimeException(
                    "Please enter your email or Student ID");
        }

        if (request.getPassword() == null ||
                request.getPassword().isBlank()) {
            throw new RuntimeException("Please enter your password");
        }

        String loginId = request.getEmail().trim();

        User user = userRepository.findByEmail(loginId)
                .or(() -> userRepository.findByStudentId(loginId))
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole()
        );

        return new AuthResponse(
                token,
                "Login successful",
                user.getRole()
        );
    }
}

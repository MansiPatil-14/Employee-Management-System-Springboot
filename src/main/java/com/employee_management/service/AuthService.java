package com.employee_management.service;

import com.employee_management.dto.RegisterRequest;
import com.employee_management.dto.ApiResponse;
import com.employee_management.exception.ResourceAlreadyExistsException;
import com.employee_management.entity.User;
import com.employee_management.repository.UserRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public ApiResponse register(RegisterRequest request) {

        // Check whether email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ResourceAlreadyExistsException(
                    "Email already registered"
            );
        }

        // Create User object
        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());

        // Encrypt password using BCrypt
        String encodedPassword =
                passwordEncoder.encode(request.getPassword());

        user.setPasswordHash(encodedPassword);

        // Save user in database
        userRepository.save(user);

        // Return success response
        return new ApiResponse("User registered successfully");
    }
}

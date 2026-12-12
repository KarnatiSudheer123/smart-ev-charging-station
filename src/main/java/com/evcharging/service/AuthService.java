package com.evcharging.service;

import com.evcharging.dto.AuthResponse;
import com.evcharging.dto.LoginRequest;
import com.evcharging.dto.RegisterRequest;
import com.evcharging.entity.Role;
import com.evcharging.entity.User;
import com.evcharging.repository.RoleRepository;
import com.evcharging.repository.UserRepository;
import com.evcharging.security.JwtService;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
        UserRepository userRepository,
        RoleRepository roleRepository,
        PasswordEncoder passwordEncoder,
        JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String normalizedEmail = request.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email is already registered");
        }

        Role userRole = roleRepository.findById("USER")
            .orElseGet(() -> roleRepository.save(new Role("USER")));

        User user = new User(
            request.fullName().trim(),
            normalizedEmail,
            request.mobileNumber(),
            passwordEncoder.encode(request.password())
        );
        user.getRoles().add(userRole);
        userRepository.save(user);
        return toResponse(user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email().trim())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
        return toResponse(user);
    }

    private AuthResponse toResponse(User user) {
        Set<String> roles = user.getRoles().stream()
            .map(Role::getName)
            .collect(Collectors.toSet());
        return new AuthResponse(
            jwtService.generateToken(user.getEmail()),
            "Bearer",
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            roles
        );
    }
}

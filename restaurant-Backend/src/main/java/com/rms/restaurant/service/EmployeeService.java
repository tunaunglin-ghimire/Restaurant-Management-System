package com.rms.restaurant.service;

import com.rms.restaurant.dto.employee.EmployeeCreateRequest;
import com.rms.restaurant.dto.employee.EmployeeResponse;
import com.rms.restaurant.dto.employee.EmployeeUpdateRequest;
import com.rms.restaurant.entity.Employee;
import com.rms.restaurant.entity.User;
import com.rms.restaurant.exception.DuplicateResourceException;
import com.rms.restaurant.exception.ResourceNotFoundException;
import com.rms.restaurant.repository.EmployeeRepository;
import com.rms.restaurant.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    // =========================================================
    // CREATE EMPLOYEE + USER
    // =========================================================

    @Transactional
    public EmployeeResponse createEmployee(
            EmployeeCreateRequest request
    ) {

        // Check email
        if (employeeRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException(
                    "Employee with email " +
                            request.email() +
                            " already exists"
            );
        }

        // Check username
        if (userRepository.existsByUsername(request.username())) {
            throw new DuplicateResourceException(
                    "Username " +
                            request.username() +
                            " already exists"
            );
        }


        // -----------------------------------------------------
        // Create User
        // -----------------------------------------------------

        User user = new User(
                request.username(),
                passwordEncoder.encode(request.password()),
                request.role()
        );

        if (request.enabled() != null) {
            user.setEnabled(request.enabled());
        }

        User savedUser = userRepository.save(user);


        // -----------------------------------------------------
        // Create Employee
        // -----------------------------------------------------

        Employee employee = Employee.builder()
                .name(request.name())
                .email(request.email())
                .phone(request.phone())
                .salary(request.salary())
                .user(savedUser)
                .build();

        Employee savedEmployee =
                employeeRepository.save(employee);


        // Set reverse relationship
        savedUser.setEmployee(savedEmployee);


        return mapToResponse(savedEmployee);
    }


    // =========================================================
    // GET ALL
    // =========================================================

    public List<EmployeeResponse> getAllEmployees() {

        return employeeRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }


    // =========================================================
    // GET BY ID
    // =========================================================

    public EmployeeResponse getEmployeeById(Long id) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Employee not found with id: " + id
                                )
                        );

        return mapToResponse(employee);
    }


    // =========================================================
    // UPDATE
    // =========================================================

    @Transactional
    public EmployeeResponse updateEmployee(
            Long id,
            EmployeeUpdateRequest request
    ) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Employee not found with id: " + id
                                )
                        );


        // -----------------------------------------------------
        // Check duplicate email
        // -----------------------------------------------------

        if (!employee.getEmail().equals(request.email())
                && employeeRepository.existsByEmail(request.email())) {

            throw new DuplicateResourceException(
                    "Employee with email " +
                            request.email() +
                            " already exists"
            );
        }


        // -----------------------------------------------------
        // Update Employee
        // -----------------------------------------------------

        employee.setName(request.name());
        employee.setEmail(request.email());
        employee.setPhone(request.phone());
        employee.setSalary(request.salary());


        // -----------------------------------------------------
        // Update User
        // -----------------------------------------------------

        User user = employee.getUser();

        if (user != null) {

            user.setRole(request.role());

            if (request.enabled() != null) {
                user.setEnabled(request.enabled());
            }

            userRepository.save(user);
        }


        Employee updatedEmployee =
                employeeRepository.save(employee);

        return mapToResponse(updatedEmployee);
    }


    // =========================================================
    // DELETE EMPLOYEE + USER
    // =========================================================

    @Transactional
    public void deleteEmployee(Long id) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Employee not found with id: " + id
                                )
                        );

        User user = employee.getUser();

        // Delete Employee first because
        // Employee contains user_id foreign key
        employeeRepository.delete(employee);

        // Then delete User
        if (user != null) {
            userRepository.delete(user);
        }
    }


    // =========================================================
    // ENABLE / DISABLE USER
    // =========================================================

    @Transactional
    public EmployeeResponse updateEmployeeStatus(
            Long id,
            boolean enabled
    ) {

        Employee employee =
                employeeRepository.findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Employee not found with id: " + id
                                )
                        );

        User user = employee.getUser();

        if (user == null) {
            throw new ResourceNotFoundException(
                    "User account not found for employee id: " + id
            );
        }

        user.setEnabled(enabled);

        userRepository.save(user);

        return mapToResponse(employee);
    }


    // =========================================================
    // ENTITY -> RESPONSE
    // =========================================================

    private EmployeeResponse mapToResponse(
            Employee employee
    ) {

        User user = employee.getUser();

        return new EmployeeResponse(

                employee.getId(),

                employee.getName(),

                employee.getEmail(),

                employee.getPhone(),

                employee.getSalary(),

                user != null
                        ? user.getUsername()
                        : null,

                user != null
                        ? user.getRole()
                        : null,

                user != null && user.isEnabled(),

                employee.getCreatedAt(),

                employee.getUpdatedAt()
        );
    }
}
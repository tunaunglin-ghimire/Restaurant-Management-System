package com.rms.restaurant.service;

import com.rms.restaurant.dto.employee.EmployeeCreateRequest;
import com.rms.restaurant.dto.employee.EmployeeResponse;
import com.rms.restaurant.dto.employee.EmployeeUpdateRequest;
import com.rms.restaurant.entity.Employee;
import com.rms.restaurant.exception.DuplicateResourceException;
import com.rms.restaurant.exception.ResourceNotFoundException;
import com.rms.restaurant.repository.EmployeeRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    // CREATE
    public EmployeeResponse createEmployee(
            EmployeeCreateRequest request
    ) {

        if (employeeRepository.existsByEmail(request.email())) {
            throw new DuplicateResourceException(
                    "Employee with email"+ request.email()+" already exists"
            );
        }

        Employee employee = Employee.builder()
                .name(request.name())
                .email(request.email())
                .phone(request.phone())
                .role(request.role())
                .salary(request.salary())
                .build();

        Employee savedEmployee =
                employeeRepository.save(employee);

        return mapToResponse(savedEmployee);
    }

    // GET ALL
    public List<EmployeeResponse> getAllEmployees() {

        return employeeRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // GET BY ID
    public EmployeeResponse getEmployeeById(Long id) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with id: " + id
                        )
                );

        return mapToResponse(employee);
    }

    // UPDATE
    public EmployeeResponse updateEmployee(
            Long id,
            @Valid EmployeeUpdateRequest request
    ) {

        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with id: " + id
                        )
                );

        if (!employee.getEmail().equals(request.email())
                && employeeRepository.existsByEmail(request.email())) {

            throw new DuplicateResourceException(
                    "Employee with email " +request.email() +" already exists"
            );
        }

        employee.setName(request.name());
        employee.setEmail(request.email());
        employee.setPhone(request.phone());
        employee.setRole(request.role());
        employee.setSalary(request.salary());

        Employee updatedEmployee =
                employeeRepository.save(employee);

        return mapToResponse(updatedEmployee);
    }

    // DELETE
    public void deleteEmployee(Long id) {

        if (!employeeRepository.existsById(id)) {
            throw new ResourceNotFoundException(
                    "Employee not found with id: " + id
            );
        }

        employeeRepository.deleteById(id);
    }

    // ENTITY → DTO
    private EmployeeResponse mapToResponse(
            Employee employee
    ) {

        return new EmployeeResponse(
                employee.getId(),
                employee.getName(),
                employee.getEmail(),
                employee.getPhone(),
                employee.getRole(),
                employee.getSalary(),
                employee.getCreatedAt(),
                employee.getUpdatedAt()
        );
    }
}
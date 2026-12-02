package com.employee_management.service;

import java.util.List;
import java.util.ArrayList;
import com.employee_management.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import com.employee_management.dto.EmployeeRequest;
import com.employee_management.dto.EmployeeResponse;
import com.employee_management.entity.Employee;
import com.employee_management.exception.ResourceAlreadyExistsException;
import com.employee_management.repository.EmployeeRepository;
import com.employee_management.dto.EmployeeRequest;
import com.employee_management.dto.EmployeeResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import com.employee_management.security.CustomUserDetails;
@Service
public class EmployeeService {

	private final EmployeeRepository employeeRepository;

	public EmployeeService(EmployeeRepository employeeRepository) {
		this.employeeRepository = employeeRepository;
	}

	public EmployeeResponse createEmployee(EmployeeRequest request) {

		if (employeeRepository.existsByEmail(request.getEmail())) {
			throw new ResourceAlreadyExistsException("Employee email already exists");
		}

		if (employeeRepository.existsByEmployeeCode(request.getEmployeeCode())) {
			throw new ResourceAlreadyExistsException("Employee code already exists");
		}

		Employee employee = new Employee();

		Authentication authentication =
		        SecurityContextHolder.getContext().getAuthentication();

		CustomUserDetails userDetails =
		        (CustomUserDetails) authentication.getPrincipal();

		employee.setCreatedBy(userDetails.getUser());
		employee.setEmployeeCode(request.getEmployeeCode());
		employee.setFirstName(request.getFirstName());
		employee.setLastName(request.getLastName());
		employee.setEmail(request.getEmail());
		employee.setPhone(request.getPhone());
		employee.setDepartment(request.getDepartment());
		employee.setJobTitle(request.getJobTitle());
		employee.setSalary(request.getSalary());
		employee.setHireDate(request.getHireDate());

		Employee savedEmployee = employeeRepository.save(employee);

		EmployeeResponse response = new EmployeeResponse();

		response.setId(savedEmployee.getId());
		response.setEmployeeCode(savedEmployee.getEmployeeCode());
		response.setFirstName(savedEmployee.getFirstName());
		response.setLastName(savedEmployee.getLastName());
		response.setEmail(savedEmployee.getEmail());
		response.setPhone(savedEmployee.getPhone());
		response.setDepartment(savedEmployee.getDepartment());
		response.setJobTitle(savedEmployee.getJobTitle());
		response.setSalary(savedEmployee.getSalary());
		response.setHireDate(savedEmployee.getHireDate());
		response.setCreatedAt(savedEmployee.getCreatedAt());
		response.setUpdatedAt(savedEmployee.getUpdatedAt());

		return response;
	}

	public List<EmployeeResponse> getAllEmployees() {

		List<Employee> employees = employeeRepository.findAll();

		List<EmployeeResponse> responses = new ArrayList<>();

		for (Employee employee : employees) {

			EmployeeResponse response = new EmployeeResponse();

			response.setId(employee.getId());
			response.setEmployeeCode(employee.getEmployeeCode());
			response.setFirstName(employee.getFirstName());
			response.setLastName(employee.getLastName());
			response.setEmail(employee.getEmail());
			response.setPhone(employee.getPhone());
			response.setDepartment(employee.getDepartment());
			response.setJobTitle(employee.getJobTitle());
			response.setSalary(employee.getSalary());
			response.setHireDate(employee.getHireDate());
			response.setCreatedAt(employee.getCreatedAt());
			response.setUpdatedAt(employee.getUpdatedAt());

			responses.add(response);
		}

		return responses;
	}
	
	public EmployeeResponse getEmployeeById(Long id) {

	    Employee employee = employeeRepository.findById(id)
	            .orElseThrow(() ->
	                new ResourceNotFoundException("Employee not found with id: " + id));

	    EmployeeResponse response = new EmployeeResponse();

	    response.setId(employee.getId());
	    response.setEmployeeCode(employee.getEmployeeCode());
	    response.setFirstName(employee.getFirstName());
	    response.setLastName(employee.getLastName());
	    response.setEmail(employee.getEmail());
	    response.setPhone(employee.getPhone());
	    response.setDepartment(employee.getDepartment());
	    response.setJobTitle(employee.getJobTitle());
	    response.setSalary(employee.getSalary());
	    response.setHireDate(employee.getHireDate());
	    response.setCreatedAt(employee.getCreatedAt());
	    response.setUpdatedAt(employee.getUpdatedAt());

	    return response;
	}
	
	public EmployeeResponse updateEmployee(Long id, EmployeeRequest request) {

	    Employee employee = employeeRepository.findById(id)
	            .orElseThrow(() ->
	                new ResourceNotFoundException("Employee not found with id: " + id));

	    if (employeeRepository.existsByEmailAndIdNot(request.getEmail(), id)) {
	        throw new ResourceAlreadyExistsException("Email already exists");
	    }

	    if (employeeRepository.existsByEmployeeCodeAndIdNot(
	            request.getEmployeeCode(), id)) {
	        throw new ResourceAlreadyExistsException("Employee code already exists");
	    }

	    employee.setEmployeeCode(request.getEmployeeCode());
	    employee.setFirstName(request.getFirstName());
	    employee.setLastName(request.getLastName());
	    employee.setEmail(request.getEmail());
	    employee.setPhone(request.getPhone());
	    employee.setDepartment(request.getDepartment());
	    employee.setJobTitle(request.getJobTitle());
	    employee.setSalary(request.getSalary());
	    employee.setHireDate(request.getHireDate());

	    Employee updatedEmployee = employeeRepository.save(employee);

	    EmployeeResponse response = new EmployeeResponse();
	    response.setId(updatedEmployee.getId());
	    response.setEmployeeCode(updatedEmployee.getEmployeeCode());
	    response.setFirstName(updatedEmployee.getFirstName());
	    response.setLastName(updatedEmployee.getLastName());
	    response.setEmail(updatedEmployee.getEmail());
	    response.setPhone(updatedEmployee.getPhone());
	    response.setDepartment(updatedEmployee.getDepartment());
	    response.setJobTitle(updatedEmployee.getJobTitle());
	    response.setSalary(updatedEmployee.getSalary());
	    response.setHireDate(updatedEmployee.getHireDate());
	    response.setCreatedAt(updatedEmployee.getCreatedAt());
	    response.setUpdatedAt(updatedEmployee.getUpdatedAt());

	    return response;
	}
	
	public void deleteEmployee(Long id) {

	    Employee employee = employeeRepository.findById(id)
	            .orElseThrow(() ->
	                new ResourceNotFoundException(
	                    "Employee not found with id: " + id));

	    employeeRepository.delete(employee);
	}
}

package com.employee_management.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
public class EmployeeRequest {

	@Size(max = 10, message = "Employee code cannot exceed 10 characters")
	@NotBlank(message = "Employee code is required")
	private String employeeCode;

	@Size(max = 100, message = "First name cannot exceed 100 characters")
	@NotBlank(message = "First name is required")
	private String firstName;

	@Size(max = 100, message = "Last name cannot exceed 100 characters")
	@NotBlank(message = "Last name is required")
	private String lastName;

	@Size(max = 150, message = "Email cannot exceed 150 characters")
	@NotBlank(message = "Email is required")
	@Email(message = "Enter a valid email")
	private String email;

	@Size(max = 20, message = "Phone cannot exceed 20 characters")
	private String phone;

	@Size(max = 100, message = "Department cannot exceed 100 characters")
	@NotBlank(message = "Department is required")
	private String department;

	@Size(max = 100, message = "Job title cannot exceed 100 characters")
	private String jobTitle;

    @NotNull(message = "Salary is required")
    @Positive(message = "Salary must be greater than zero")
    private BigDecimal salary;

    private LocalDate hireDate;

	public String getEmployeeCode() {
		return employeeCode;
	}

	public void setEmployeeCode(String employeeCode) {
		this.employeeCode = employeeCode;
	}

	public String getFirstName() {
		return firstName;
	}

	public void setFirstName(String firstName) {
		this.firstName = firstName;
	}

	public String getLastName() {
		return lastName;
	}

	public void setLastName(String lastName) {
		this.lastName = lastName;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPhone() {
		return phone;
	}

	public void setPhone(String phone) {
		this.phone = phone;
	}

	public String getDepartment() {
		return department;
	}

	public void setDepartment(String department) {
		this.department = department;
	}

	public String getJobTitle() {
		return jobTitle;
	}

	public void setJobTitle(String jobTitle) {
		this.jobTitle = jobTitle;
	}

	public BigDecimal getSalary() {
		return salary;
	}

	public void setSalary(BigDecimal salary) {
		this.salary = salary;
	}

	public LocalDate getHireDate() {
		return hireDate;
	}

	public void setHireDate(LocalDate hireDate) {
		this.hireDate = hireDate;
	}

    
}

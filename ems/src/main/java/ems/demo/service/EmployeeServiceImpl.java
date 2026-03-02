package ems.demo.service;

import ems.demo.Mapper.EmployeeMapper;
import ems.demo.dto.EmployeeDto;
import ems.demo.entity.Employee;
import ems.demo.exception.EmployeeResourceNotFoundException;
import ems.demo.repository.Employeerepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EmployeeServiceImpl implements EmployeeService {
    private Employeerepository employeerepository;

    public EmployeeServiceImpl(Employeerepository employeerepository) {
        this.employeerepository = employeerepository;
    }

    @Override
    public EmployeeDto createNewEmployee(EmployeeDto employeeDto){
        if (employeerepository.findByEmail(employeeDto.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Employee with email " + employeeDto.getEmail() + " already exists");
        }

        Employee newemployee = EmployeeMapper.mapToEmployee(employeeDto);
        Employee savedEmployee = employeerepository.save(newemployee);
        return EmployeeMapper.mapToEmployeeDto(savedEmployee);

    }
    @Override
    public List<EmployeeDto> getAllEmployees() {
        List<Employee> allemployees = employeerepository.findAll();
        return allemployees.stream()
                .map(EmployeeMapper::mapToEmployeeDto)
                .collect(Collectors.toList());
    }

    @Override
    public EmployeeDto getEmployeeById(Long id) {
        Employee employee = employeerepository.findById(id)
                .orElseThrow(() -> new EmployeeResourceNotFoundException("Employee not found with id: " + id));
        return EmployeeMapper.mapToEmployeeDto(employee);
    }

    @Override
    public EmployeeDto updateEmployeeById(Long id, EmployeeDto employeeDto) {
        Employee employee = employeerepository.findById(id)
                .orElseThrow(() -> new EmployeeResourceNotFoundException("Employee not found with id: " + id));
        
        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmail(employeeDto.getEmail());
        
        Employee updatedEmployee = employeerepository.save(employee);
        return EmployeeMapper.mapToEmployeeDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee employee = employeerepository.findById(id)
                .orElseThrow(() -> new EmployeeResourceNotFoundException("Employee not found with id: " + id));
        employeerepository.delete(employee);
    }

}

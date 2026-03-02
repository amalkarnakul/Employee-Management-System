package ems.demo.repository;

import ems.demo.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface Employeerepository extends JpaRepository<Employee,Long> {

    Optional<Employee> findByEmail(String email);

}

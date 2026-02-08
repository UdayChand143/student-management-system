package com.uday.SBAPP02.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.uday.SBAPP02.model.Student;

public interface StudentRepo extends JpaRepository<Student, Integer> {

    List<Student> findAllByOrderBySidAsc();

    Optional<Student> findBySname(String sname);
   

}

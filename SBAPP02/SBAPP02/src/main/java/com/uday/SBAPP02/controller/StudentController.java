package com.uday.SBAPP02.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.uday.SBAPP02.model.Student;
import com.uday.SBAPP02.repo.StudentRepo;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("api/v1")
public class StudentController {

    @Autowired
    StudentRepo studentrepo;

    // GET ALL
    @GetMapping("stList")
    public List<Student> getStudentList() {
        return studentrepo.findAll();
    }

    // GET BY ID
    @GetMapping("getStudent/{sid}")
    public ResponseEntity<Student> getStudentById(@PathVariable int sid) {
        Optional<Student> student = studentrepo.findById(sid);
        return student.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // GET BY NAME
    @GetMapping("getStudentByName/{sname}")
    public ResponseEntity<Student> getStudentByName(@PathVariable String sname) {
        Optional<Student> student = studentrepo.findBySname(sname);
        return student.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).build());
    }

    // INSERT
    @PostMapping("insertStudent")
    public Student insertStudent(@RequestBody Student student) {
        return studentrepo.save(student);
    }

    // UPDATE
    @PostMapping("updateStudent/{sid}")
    public ResponseEntity<Student> updateStudent(@RequestBody Student student, @PathVariable int sid) {
        Optional<Student> optional = studentrepo.findById(sid);

        if(optional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Student existingStudent = optional.get();
        existingStudent.setAge(student.getAge());
        existingStudent.setBranch(student.getBranch());
        existingStudent.setCity(student.getCity());
        existingStudent.setMobile(student.getMobile());
        existingStudent.setSname(student.getSname());

        return ResponseEntity.ok(studentrepo.save(existingStudent));
    }

    // PATCH
    @PatchMapping("patchWork/{sid}")
    public ResponseEntity<Student> patchStudent(@RequestBody Student student, @PathVariable int sid) {
        Optional<Student> optional = studentrepo.findById(sid);

        if(optional.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        Student existingStudent = optional.get();
        existingStudent.setCity(student.getCity());

        return ResponseEntity.ok(studentrepo.save(existingStudent));
    }

    // DELETE
    @DeleteMapping("deleteStudent/{sid}")
    public ResponseEntity<String> deleteStudent(@PathVariable int sid) {

        if(studentrepo.existsById(sid)) {
            studentrepo.deleteById(sid);
            return ResponseEntity.ok("Student deleted successfully");
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Student not found");
        }
    }
}

import React, { useState } from "react";
import axios from "axios";

function StudentForm() {

  const [student, setStudent] = useState({
    sname: "",
    age: "",
    city: "",
    mobile: "",
    branch: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const saveStudent = (e) => {
    e.preventDefault();

    const data = {
      sname: student.sname,
      age: Number(student.age),
      city: student.city,
      mobile: Number(student.mobile),
      branch: student.branch
    };

    axios.post("http://localhost:8888/api/v1/insertStudent", data)
      .then(() => {
        alert("Student Inserted Successfully ✅");
        setStudent({
          sname: "",
          age: "",
          city: "",
          mobile: "",
          branch: ""
        });
      })
      .catch(() => {
        alert("Error inserting student ❌");
      });
  };

  return (
    <div className="card">
      <h2>Add Student</h2>

      <form onSubmit={saveStudent}>
        <input name="sname" placeholder="Name" value={student.sname} onChange={handleChange} />
        <input name="age" placeholder="Age" value={student.age} onChange={handleChange} />
        <input name="city" placeholder="City" value={student.city} onChange={handleChange} />
        <input name="mobile" placeholder="Mobile" value={student.mobile} onChange={handleChange} />
        <input name="branch" placeholder="Branch" value={student.branch} onChange={handleChange} />

        <button type="submit">Save Student</button>
      </form>
    </div>
  );
}

export default StudentForm;

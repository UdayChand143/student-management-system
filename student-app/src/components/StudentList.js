import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8888/api/v1/stList")
      .then(res => setStudents(res.data))
      .catch(() => alert("Error fetching students"));
  }, []);

  return (
    <div className="card">
      <h2>Student List</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Mobile</th>
            <th>Branch</th>
          </tr>
        </thead>

        <tbody>
          {students.map(stu => (
            <tr key={stu.sid}>
              <td>{stu.sid}</td>
              <td>{stu.sname}</td>
              <td>{stu.age}</td>
              <td>{stu.city}</td>
              <td>{stu.mobile}</td>
              <td>{stu.branch}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;

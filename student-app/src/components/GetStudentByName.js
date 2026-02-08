import React, { useState } from "react";
import axios from "axios";

function GetStudentByName() {

  const [name, setName] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const searchStudent = () => {
    setStudent(null);
    setError("");

    axios.get(`http://localhost:8888/api/v1/getStudentByName/${name}`)
      .then(res => {
        if (!res.data) {
          setError("No student found ❌");
        } else {
          setStudent(res.data);
        }
      })
      .catch(() => setError("No student found ❌"));
  };

  return (
    <div className="card">
      <h2>Get Student By Name</h2>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={searchStudent}>Search</button>

      {error && <p className="error">{error}</p>}

      {student && (
        <table>
          <tbody>
            <tr><td>ID</td><td>{student.sid}</td></tr>
            <tr><td>Name</td><td>{student.sname}</td></tr>
            <tr><td>Age</td><td>{student.age}</td></tr>
            <tr><td>City</td><td>{student.city}</td></tr>
            <tr><td>Mobile</td><td>{student.mobile}</td></tr>
            <tr><td>Branch</td><td>{student.branch}</td></tr>
          </tbody>
        </table>
      )}
    </div>
  );
}

export default GetStudentByName;

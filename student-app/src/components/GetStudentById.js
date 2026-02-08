import React, { useState } from "react";
import axios from "axios";

function GetStudentById() {

  const [sid, setSid] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");

  const getStudent = () => {
    setError("");
    setStudent(null);

    axios.get(`http://localhost:8888/api/v1/getStudent/${sid}`)
      .then(res => setStudent(res.data))
      .catch(() => setError("Student not found ❌"));
  };

  return (
    <div className="card">
      <h2>Get Student By ID</h2>

      <input
        type="number"
        placeholder="Enter Student ID"
        value={sid}
        onChange={(e) => setSid(e.target.value)}
      />

      <button onClick={getStudent}>Search</button>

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

export default GetStudentById;

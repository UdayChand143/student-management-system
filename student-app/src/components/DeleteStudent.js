import React, { useState } from "react";
import axios from "axios";

function DeleteStudent() {

  const [sid, setSid] = useState("");
  const [message, setMessage] = useState("");

  const deleteStudent = () => {
    axios.delete(`http://localhost:8888/api/v1/deleteStudent/${sid}`)
      .then(() => {
        setMessage("Student deleted successfully ✅");
      })
      .catch(() => {
        setMessage("Student not found ❌");
      });
  };

  return (
    <div className="card">
      <h2>Delete Student</h2>

      <input
        type="number"
        placeholder="Enter Student ID"
        value={sid}
        onChange={(e) => setSid(e.target.value)}
      />

      <button onClick={deleteStudent}>Delete</button>

      {message && <p>{message}</p>}
    </div>
  );
}

export default DeleteStudent;

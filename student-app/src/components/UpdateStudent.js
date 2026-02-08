import React, { useState } from "react";
import axios from "axios";

function UpdateStudent() {

  const [sid, setSid] = useState("");
  const [student, setStudent] = useState({
    sname: "",
    age: "",
    city: "",
    mobile: "",
    branch: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const update = () => {

    if (!sid) {
      setMsg("Please enter Student ID ❌");
      return;
    }

    const data = {
      ...student,
      age: Number(student.age),
      mobile: Number(student.mobile)
    };

    axios.post(`http://localhost:8888/api/v1/updateStudent/${sid}`, data)
      .then(() => {
        setMsg("Updated Successfully ✅");
        setSid("");
        setStudent({
          sname: "",
          age: "",
          city: "",
          mobile: "",
          branch: ""
        });
      })
      .catch(() => setMsg("Update Failed ❌"));
  };

  return (
    <div className="card">
      <h2>Update Student</h2>

      <input
        placeholder="Student ID"
        value={sid}
        onChange={(e) => setSid(e.target.value)}
      />

      <input name="sname" placeholder="Name" value={student.sname} onChange={handleChange} />
      <input name="age" placeholder="Age" value={student.age} onChange={handleChange} />
      <input name="city" placeholder="City" value={student.city} onChange={handleChange} />
      <input name="mobile" placeholder="Mobile" value={student.mobile} onChange={handleChange} />
      <input name="branch" placeholder="Branch" value={student.branch} onChange={handleChange} />

      <button onClick={update}>Update</button>

      {msg && <p>{msg}</p>}
    </div>
  );
}

export default UpdateStudent;

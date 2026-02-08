import React, { useState } from "react";
import axios from "axios";

function PatchStudent() {

  const [sid, setSid] = useState("");
  const [city, setCity] = useState("");
  const [msg, setMsg] = useState("");

  const patch = () => {

    if (!sid || !city) {
      setMsg("Enter ID and City ❌");
      return;
    }

    axios.patch(
      `http://localhost:8888/api/v1/patchWork/${sid}`,
      { city: city }
    )
      .then(() => {
        setMsg("City Updated Successfully ✅");
        setSid("");
        setCity("");
      })
      .catch(() => setMsg("Update Failed ❌"));
  };

  return (
    <div className="card">
      <h2>Patch Student City</h2>

      <input
        placeholder="Student ID"
        value={sid}
        onChange={(e) => setSid(e.target.value)}
      />

      <input
        placeholder="New City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={patch}>Update City</button>

      {msg && <p>{msg}</p>}
    </div>
  );
}

export default PatchStudent;

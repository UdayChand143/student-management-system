import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import DeleteStudent from "./components/DeleteStudent";
import GetStudentById from "./components/GetStudentById";
import GetStudentByName from "./components/GetStudentByName";
import UpdateStudent from "./components/UpdateStudent";
import PatchStudent from "./components/PatchStudent";

import "./App.css";

function App() {
  return (
    <Router>
      <div className="main-bg">   {/* GRADIENT BACKGROUND */}

        <div className="header">
          <h1>Student Management System</h1>
        </div>

        <div className="app-container">

          {/* NAVBAR */}
          <div className="nav">
            <Link to="/">Add</Link>
            <Link to="/list">List</Link>
            <Link to="/getid">Get ID</Link>
            <Link to="/getname">Get Name</Link>
            <Link to="/update">Update</Link>
            <Link to="/patch">Patch</Link>
            <Link to="/delete">Delete</Link>
          </div>

          <Routes>
            <Route path="/" element={<StudentForm />} />
            <Route path="/list" element={<StudentList />} />
            <Route path="/getid" element={<GetStudentById />} />
            <Route path="/getname" element={<GetStudentByName />} />
            <Route path="/update" element={<UpdateStudent />} />
            <Route path="/patch" element={<PatchStudent />} />
            <Route path="/delete" element={<DeleteStudent />} />
          </Routes>

        </div>
      </div>
    </Router>
  );
}

export default App;

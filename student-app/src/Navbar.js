import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>StudentMS</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add</Link>
        <Link to="/list">List</Link>
        <Link to="/getid">Get ID</Link>
        <Link to="/update">Update</Link>
        <Link to="/delete">Delete</Link>
      </div>
    </nav>
  );
}

export default Navbar;

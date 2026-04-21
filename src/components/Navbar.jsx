import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-4 shadow">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          ✈️ TravelX
        </NavLink>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto">
            <li >
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>
            <li >
              <NavLink className="nav-link" to="/about">About</NavLink>
            </li>
            <li >
              <NavLink className="nav-link" to="/services">Services</NavLink>
            </li>
            <li >
              <NavLink className="nav-link" to="/contact">Contact</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
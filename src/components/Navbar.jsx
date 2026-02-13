import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <span className="navbar-brand fw-bold">ModMarket</span>
      <div>
        <NavLink to="/" className="nav-link d-inline text-white mx-2">Home</NavLink>
        <NavLink to="/apps" className="nav-link d-inline text-white mx-2">Apps</NavLink>
        <NavLink to="/contact" className="nav-link d-inline text-white mx-2">Contact</NavLink>
      </div>
    </nav>
  )
}

export default Navbar;

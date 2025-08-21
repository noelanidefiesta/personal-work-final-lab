import { NavLink } from "react-router-dom";

export default function NavBar() {
    return (
        <nav>
            <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>Home</NavLink>
            <NavLink to="/products" className={({ isActive }) => isActive ? "active" : ""}>Records</NavLink>
            <NavLink to="/products/new" className={({ isActive }) => isActive ? "active" : ""}>Add Record</NavLink>
        </nav>
    );
}

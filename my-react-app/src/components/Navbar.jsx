import { NavLink } from "react-router-dom"

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Hazzardous Trucking</h2>

            <ul>
                <li>
                    <NavLink to="/" end>
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/services">
                        Services
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/contact">
                        Contact
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar

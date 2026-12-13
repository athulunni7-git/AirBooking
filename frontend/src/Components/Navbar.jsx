import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const [menuOpen, setMenuOpen] = useState(false);

    const token = localStorage.getItem("access");
    const isAdmin = localStorage.getItem("is_admin") === "true";

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);


    function handleLogout() {

        localStorage.clear();

        navigate("/login");
    }


    return (

        <nav className="ab-navbar">

            <div className="ab-navbar__container">

                <Link
                    className="ab-navbar__brand"
                    to="/"
                >
                    AirBooking<span>.</span>
                </Link>


                <button
                    className="ab-navbar__toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>


                <div className={`ab-navbar__links ${menuOpen ? "ab-navbar__links--open" : ""}`}>

                    {!token ? (

                        <>
                            <NavLink to="/" end className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Home
                            </NavLink>

                            <NavLink to="/register" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Register
                            </NavLink>

                            <NavLink
                                to="/login"
                                className={({ isActive }) =>
                                    `ab-nav-login ${isActive ? "active" : ""}`
                                }
                            >
                                Login
                            </NavLink>
                        </>

                    ) : isAdmin ? (

                        <>
                            <NavLink to="/" end className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Home
                            </NavLink>

                            <NavLink to="/liveflights" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Live Flights
                            </NavLink>

                            <NavLink to="/admin-dashboard" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Dashboard
                            </NavLink>

                            <NavLink to="/pending-users" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Pending Users
                            </NavLink>

                            <NavLink to="/admin/flightmanagement" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Flights
                            </NavLink>

                            <NavLink to="/admin/bookingmanagement" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Bookings
                            </NavLink>
                        </>

                    ) : (

                        <>
                            <NavLink to="/" end className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Home
                            </NavLink>

                            <NavLink to="/user-dashboard" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Dashboard
                            </NavLink>

                            <NavLink to="/flights/" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Flights
                            </NavLink>

                            <NavLink to="/mytrips" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                My Trips
                            </NavLink>

                            <NavLink to="/liveflights" className={({ isActive }) =>
                                `ab-nav-link ${isActive ? "active" : ""}`
                            }>
                                Live Flights
                            </NavLink>
                        </>

                    )}


                    {token && (

                        <button
                            className="ab-navbar__logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>

                    )}

                </div>

            </div>

        </nav>

    );

}

export default Navbar;
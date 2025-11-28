import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 20px",
            backgroundColor: "#333",
            color: "white"
        }}>

            {/* Logo */}
            <h2>Employee Management System</h2>

            {/* Menu Links */}
            <div>
                <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
                <Link to="/employees" style={linkStyle}>Employees</Link>
                <Link to="/" style={logoutStyle}>Logout</Link>
            </div>
        </nav>
    );
}

const linkStyle = {
    color: "white",
    marginRight: "20px",
    textDecoration: "none",
    fontSize: "18px"
};

const logoutStyle = {
    color: "red",
    textDecoration: "none",
    fontSize: "18px"
};

import React, { useState } from "react";
import "./Nav.css";
import logo from '../assets/internify_logo.svg'

export const Nav = () => {
    const [activeLink, setActiveLink] = useState("Internships");
    return (
        <>
            <div className="nav-container">
                <div className="nav-wrapper">
                    <div className="logo">
                        <img src={logo} alt="" />
                    </div>
                    <div className="nav-links">
                        <ul>
                            <li>Internships</li>
                            <li>About us</li>
                            <li>Contact us</li>
                        </ul>
                    </div>
                    <div className="nav-btn">
                        <button>Login</button>
                    </div>
                </div>
            </div>
        </>
    )
}
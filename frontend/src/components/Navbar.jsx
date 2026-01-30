import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <div className="logo">
                    <img src="/assets/images/logo.svg" alt="RealTrust Logo" />
                </div>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#portfolio">Projects</a></li>
                    <li><a href="#testimonials">Testimonials</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                <div className="nav-cta">
                    <button className="btn btn-outline">Contact us</button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

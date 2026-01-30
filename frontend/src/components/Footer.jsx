import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-left">
                    <p>All Rights Reserved 2023</p>
                </div>

                <div className="footer-center">
                    <div className="footer-logo">
                        <img src="/assets/images/logo.svg" alt="Icon" className="logo-icon" />
                        <span className="brand-name">Real Trust</span>
                    </div>
                </div>

                <div className="footer-right">
                    <div className="social-links">
                        <a href="#"><img src="/assets/icons/Group.svg" alt="Instagram" /></a>
                        <a href="#"><img src="/assets/icons/Frame.svg" alt="Facebook" /></a>
                        <a href="#"><img src="/assets/icons/Linkedin.svg" alt="LinkedIn" /></a>
                        <a href="#"><img src="/assets/icons/Group-1.svg" alt="Twitter" /></a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

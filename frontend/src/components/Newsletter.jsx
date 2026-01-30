import React from 'react';
import './Newsletter.css';

const Newsletter = () => {
    return (
        <section className="newsletter">
            <div className="container newsletter-container">
                <div className="newsletter-nav">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#projects">Projects</a>
                    <a href="#testimonials">Testimonials</a>
                    <a href="#contact">Contact</a>
                </div>
                <div className="newsletter-right">
                    <span className="subscribe-text">Subscribe Us</span>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter Email Address" />
                        <button className="btn-subscribe">Subscribe</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;

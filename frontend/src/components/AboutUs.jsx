import React from 'react';
import './AboutUs.css';

const AboutUs = () => {
    return (
        <section className="about-us" id="about">
            <div className="container about-container">
                <div className="about-content-centered">
                    <h2 className="section-title">About Us</h2>
                    <div className="title-underline"></div>
                    <p className="description">
                        Fifteen years of experience in real estate, excellent customer service and a
                        commitment to work hard, listen and follow through. We provide quality service to
                        build relationships with clients and more importantly, maintain those relationships
                        by communicating effectively.
                    </p>
                    <button className="btn btn-primary-outline">LEARN MORE</button>
                </div>
                {/* Background Decorations */}
                <div className="about-decoration-left"></div>
                <div className="about-decoration-right"></div>
            </div>
        </section>
    );
};

export default AboutUs;

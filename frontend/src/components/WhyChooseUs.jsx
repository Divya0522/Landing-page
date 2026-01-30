import React from 'react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    return (
        <section className="why-choose-us" id="services">
            <div className="container">
                <div className="section-title">
                    <h2>Why Choose Us?</h2>
                    <p>We provide comprehensive real estate solutions tailored to your unique needs.</p>
                </div>
                <div className="features-grid">
                    <div className="feature-item">
                        <div className="feature-icon-wrapper">
                            <img src="/assets/icons/home.svg" alt="Potential ROI" />
                        </div>
                        <h3>Potential ROI</h3>
                        <p>Whether you are looking to buy a rental property or sell your current home for top dollar, we can help you maximize your return on investment.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-wrapper">
                            <img src="/assets/icons/paintbrush-2.svg" alt="Design" />
                        </div>
                        <h3>Design</h3>
                        <p>Our design team can assist you with your renovation project, whether it is a complete remodel or just a few upgrades.</p>
                    </div>
                    <div className="feature-item">
                        <div className="feature-icon-wrapper">
                            <img src="/assets/icons/circle-dollar-sign.svg" alt="Marketing" />
                        </div>
                        <h3>Marketing</h3>
                        <p>Targeting the right audience is key to selling your property. Our marketing team uses the latest technology to ensure your home is seen.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

import React from 'react';
import './Expertise.css';

const Expertise = () => {
    return (
        <section className="expertise">
            <div className="container expertise-container">
                <div className="expertise-left">
                    <div className="left-decor-container">
                        <img src="/assets/shapes/Ellipse 19.svg" alt="" className="shape shape-ellipse-19" />
                        <img src="/assets/shapes/Ellipse 8.svg" alt="" className="shape shape-ellipse-8-fill" />
                        <img src="/assets/Ellipse 7.svg" alt="" className="shape shape-ellipse-7-border" />
                        <img src="/assets/shapes/Group 1.svg" alt="" className="shape shape-group-1" />
                    </div>
                    <div className="expertise-text">
                        <h2>Not Your Average Realtor</h2>
                        <p className="description">
                            Real estate is a systems for buying property, it consists
                            of real building, land, and other resources to help
                            homeowner updated with their status.
                        </p>
                    </div>
                </div>

                <div className="expertise-right">
                    <div className="circular-layout">
                        <img src="/assets/Ellipse 1.svg" alt="" className="bg-circle" />
                        <img src="/assets/Ellipse 7.svg" alt="" className="border-overlay" />

                        <div className="image-group">
                            <img src="/assets/images/Ellipse 11.svg" alt="Main Realtor" className="img-main" />
                            <img src="/assets/images/Ellipse 12.svg" alt="Top Realtor" className="img-top" />
                            <img src="/assets/images/Ellipse 13.svg" alt="Bottom Realtor" className="img-bottom" />
                        </div>

                        <div className="decorative-dots">
                            <img src="/assets/shapes/Ellipse 24-1.svg" alt="" className="dot blue-dot" />
                            <img src="/assets/shapes/Ellipse 25.svg" alt="" className="dot orange-dot" />
                            <img src="/assets/shapes/Ellipse 26.svg" alt="" className="dot light-blue-dot" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Expertise;

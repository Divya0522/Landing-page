import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1>Consultation, <br />Design, <br />& Marketing</h1>
                </div>

                <div className="hero-form-wrapper">
                    <div className="form-card">
                        <h2>Get a Free <br />Consultation</h2>
                        <form>
                            <div className="form-group">
                                <input type="text" placeholder="Full Name" />
                            </div>
                            <div className="form-group">
                                <input type="email" placeholder="Enter Email Address" />
                            </div>
                            <div className="form-group">
                                <input type="text" placeholder="Mobile Number" />
                            </div>
                            <div className="form-group">
                                <input type="text" placeholder="Area, City" />
                            </div>
                            <button type="submit" className="btn-get-quote">Get Quick Quote</button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;

import React from 'react';
import './ImageCollage.css';

const ImageCollage = () => {
    return (
        <section className="image-collage-section">
            <div className="container collage-container">
                {/* Background Shapes */}
                <div className="bg-circle-faded-1"></div>
                <div className="bg-circle-faded-2"></div>

                <div className="collage-grid">
                    {/* Left Image: Handshake or similar */}
                    <div className="collage-item item-left">
                        <img src="/assets/images/pexels-fauxels-3182834.svg" alt="Collaboration" />
                        <div className="collage-decor-l-orange"></div>
                    </div>

                    {/* Center Image: Group working */}
                    <div className="collage-item item-center">
                        <img src="/assets/images/young-couple-examining-blueprints-with-real-estate-agent-while-buying-new-home 1.svg" alt="Teamwork" />
                        <div className="collage-decor-square-blue"></div>
                    </div>

                    {/* Right Image: Talking */}
                    <div className="collage-item item-right">
                        <img src="/assets/images/pexels-brett-sayles-2881232.svg" alt="Consultation" />
                        <div className="collage-decor-l-blue"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImageCollage;

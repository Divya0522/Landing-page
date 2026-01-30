import React from 'react';
import './FooterBanner.css';

const FooterBanner = () => {
    return (
        <section className="footer-banner">
            <div className="footer-banner-overlay"></div>
            <div className="container footer-banner-content">
                <h2>Learn more about our listing process, as well as our additional staging and design work.</h2>
                <button className="btn-learn-more">LEARN MORE</button>
            </div>
        </section>
    );
};

export default FooterBanner;

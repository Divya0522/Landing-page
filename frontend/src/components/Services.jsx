import React from 'react';
import './Services.css';

const servicesData = [
    {
        icon: '/assets/icons/home.svg',
        title: 'Home Buying',
        description: 'We help you find the perfect home that fits your lifestyle and budget with our extensive local knowledge.'
    },
    {
        icon: '/assets/icons/paintbrush-2.svg',
        title: 'Interior Design',
        description: 'Our expert designers transform spaces into beautiful, functional environments tailored to your taste.'
    },
    {
        icon: '/assets/icons/circle-dollar-sign.svg',
        title: 'Invest Ment',
        description: 'Strategic real estate investment advice to maximize your returns and secure your financial future.'
    }
];

const Services = () => {
    return (
        <section className="services" id="services">
            <div className="container">
                <div className="section-title">
                    <h2>Our Services</h2>
                    <p>We provide comprehensive real estate solutions tailored to your unique needs.</p>
                </div>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="service-icon">
                                <img src={service.icon} alt={service.title} />
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;

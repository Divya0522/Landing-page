import React from 'react';
import './Portfolio.css';

const propertyData = [
    {
        image: '/assets/images/pexels-brett-sayles-2881232-1.svg',
        category: 'Consultation',
        title: 'Modern Family Villa',
        location: 'Beverly Hills, CA'
    },
    {
        image: '/assets/images/pexels-brett-sayles-2881232-2.svg',
        category: 'Design',
        title: 'Minimalist Penthouse',
        location: 'Manhattan, NY'
    },
    {
        image: '/assets/images/pexels-brett-sayles-2881232-3.svg',
        category: 'Marketing & Design',
        title: 'Lakefront Retreat',
        location: 'Lake Tahoe, NV'
    },
    {
        image: '/assets/images/pexels-brett-sayles-2881232.svg',
        category: 'Consultation & Marketing',
        title: 'Urban Office Space',
        location: 'Chicago, IL'
    },
    {
        image: '/assets/images/pexels-andres-ayrton-6578391.svg',
        category: 'Consultation',
        title: 'Cozy Townhouse',
        location: 'Seattle, WA'
    }
];

const Portfolio = () => {
    return (
        <section className="portfolio" id="portfolio">
            <div className="container">
                <div className="section-title">
                    <h2>Our Projects</h2>
                    <p>
                        We Know what buyers are looking for and suggest projects that will bring clients top dollar for the sale of their homes
                    </p>
                </div>
                <div className="portfolio-grid">
                    {propertyData.map((property, index) => (
                        <div className="property-card" key={index}>
                            <div className="property-image">
                                <img src={property.image} alt={property.title} />
                            </div>
                            <div className="property-info">
                                <p className="category">{property.category}</p>
                                <p className="project-detail">{property.title}, {property.location}</p>
                                <button className="btn-read-more">READ MORE</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;

import React from 'react';
import './Testimonials.css';

const testimonialData = [
    {
        name: 'Rowhan Smith',
        role: 'CEO, Foreclosure',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
        avatar: 'https://i.pravatar.cc/150?u=rowhan'
    },
    {
        name: 'Shipra Kayak',
        role: 'Brand Designer',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
        avatar: 'https://i.pravatar.cc/150?u=shipra'
    },
    {
        name: 'John Lepore',
        role: 'CEO, Foreclosure',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
        avatar: 'https://i.pravatar.cc/150?u=john'
    },
    {
        name: 'Marry Freeman',
        role: 'Marketing Manager at Mixit',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
        avatar: 'https://i.pravatar.cc/150?u=marry'
    },
    {
        name: 'Lucy',
        role: 'Sales Rep at Alibaba',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
        avatar: 'https://i.pravatar.cc/150?u=lucy'
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials" id="testimonials">
            <div className="container p-relative">
                <div className="decor-left">
                    <img src="/assets/shapes/Ellipse 8.svg" alt="" className="shape-ellipse-8" />
                    <img src="/assets/shapes/Ellipse 25-1.svg" alt="" className="shape-ellipse-25" />
                    <img src="/assets/shapes/Ellipse 26.svg" alt="" className="shape-ellipse-26" />
                </div>

                <div className="decor-right">
                    <img src="/assets/shapes/Group 1000001645.svg" alt="" className="shape-grid" />
                    <img src="/assets/shapes/Ellipse 21.svg" alt="" className="shape-ellipse-21" />
                </div>

                <div className="section-title">
                    <h2>Happy Clients</h2>
                </div>
                <div className="testimonial-grid">
                    {testimonialData.map((item, index) => (
                        <div className="testimonial-card" key={index}>
                            <div className="avatar-wrapper">
                                <img src={item.avatar} alt={item.name} />
                            </div>
                            <p className="testimonial-text">{item.text}</p>
                            <div className="client-info">
                                <h3>{item.name}</h3>
                                <p>{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

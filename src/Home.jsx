import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Link } from 'react-router-dom';
import './Home.css';
import MarqueeSlider from './MarqueeSlider';
import MobilityEvents from './MobilityEvents';

const Home = () => {
    // Global Navigation handled by App.jsx

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1 }
        );

        document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);



    const form = useRef();

    const handleContactSubmit = (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('.btn-submit');
        const originalText = btn.textContent;
        const originalBg = btn.style.background;

        btn.textContent = 'Sending...';

        emailjs
            .sendForm(
                'service_1fx7xun', // Replace with your Service ID
                'template_uajaddr', // Replace with your Template ID
                form.current,
                '6NaCQApZUBseX-f2q' // Replace with your Public Key
            )
            .then(
                () => {
                    btn.textContent = 'Message Sent!';
                    btn.style.background = 'linear-gradient(135deg, #27ae60, #2ecc71)';
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.background = originalBg;
                        e.target.reset();
                    }, 3000);
                },
                (error) => {
                    console.error('FAILED...', error.text);
                    btn.textContent = 'Failed to Send';
                    btn.style.background = 'red';
                    setTimeout(() => {
                        btn.textContent = originalText;
                        btn.style.background = originalBg;
                    }, 3000);
                }
            );
    };

    return (
        <div className="home-container">


            {/* HERO */}
            <section className="hero" id="home">
                <div className="hero-content">
                    <h1>Where <span className="gold">Education</span> Meets <span className="gold">Exploration</span></h1>
                    <p className="tagline">Learn Globally. Experience Deeply. Grow Limitlessly.</p>
                    <p>Transforming traditional learning by taking education beyond classrooms and across international borders through immersive EdTravel programs.</p>
                    <div className="hero-btns">
                        <a href="#services" className="btn-primary">Explore Programs</a>
                        <a href="#contact" className="btn-outline">Get in Touch</a>
                    </div>
                </div>
            </section>

            {/* ABOUT */}
            <section className="about" id="about">
                <div className="section-header fade-in">
                    <h2>About ZenWave Education</h2>
                    <div className="accent-line"></div>
                    <p>A global EdTravel company dedicated to creating impactful learning experiences for students</p>
                </div>
                <div className="about-grid fade-in">
                    <div className="about-text">
                        <h3>Empowering the Next Generation of Global Leaders</h3>
                        <p>ZenWave Education seamlessly integrates academic excellence, cultural immersion, and global exposure to create impactful learning experiences for students.</p>
                        <p>Our mission is to empower students with real-world knowledge, global perspectives, and cross-cultural understanding&#8212;preparing them to thrive in an interconnected world.</p>
                        <p>Through strategic collaborations with leading universities, research institutions, and industry partners worldwide, we deliver immersive programs that bridge the gap between education and practical exposure.</p>
                    </div>
                    <div className="about-stats">
                        <div className="stat-card">
                            <div className="icon">&#127758;</div>
                            <h4>Global</h4>
                            <p>University Collaborations</p>
                        </div>
                        <div className="stat-card">
                            <div className="icon">&#127891;</div>
                            <h4>Immersive</h4>
                            <p>Learning Programs</p>
                        </div>
                        <div className="stat-card">
                            <div className="icon">&#128218;</div>
                            <h4>Practical</h4>
                            <p>Industry Exposure</p>
                        </div>
                        <div className="stat-card">
                            <div className="icon">&#9989;</div>
                            <h4>End-to-End</h4>
                            <p>Managed Experience</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="services" id="services">
                <div className="section-header fade-in">
                    <h2>What We Offer</h2>
                    <div className="accent-line"></div>
                    <p>Globally integrated learning opportunities designed to equip students with industry-relevant skills and academic excellence</p>
                </div>
                <MarqueeSlider speed="40s" itemWidth="280px">
                    <div className="service-card fade-in">
                        <div className="service-icon">&#127942;</div>
                        <h3>International Workshops &amp; Certifications</h3>
                        <p>Skill-based programs conducted in collaboration with global institutions, providing internationally recognized credentials.</p>
                    </div>
                    <div className="service-card fade-in">
                        <div className="service-icon">&#128300;</div>
                        <h3>Research &amp; Laboratory Exposure</h3>
                        <p>Hands-on experience in advanced labs and innovation centers at leading research institutions worldwide.</p>
                    </div>
                    <div className="service-card fade-in">
                        <div className="service-icon">&#128188;</div>
                        <h3>Industry-Oriented Internships</h3>
                        <p>Practical exposure through international companies and startups, building career-ready skills and professional networks.</p>
                    </div>
                    <div className="service-card fade-in">
                        <div className="service-icon">&#127968;</div>
                        <h3>Global Higher Education Pathways</h3>
                        <p>Comprehensive guidance and support for students aspiring to pursue higher education abroad at top universities.</p>
                    </div>
                </MarqueeSlider>

                <MobilityEvents />
            </section>

            {/* EXPERIENCE */}
            <section className="experience" id="experience">
                <div className="section-header fade-in">
                    <h2>End-to-End Global Experience</h2>
                    <div className="accent-line"></div>
                    <p>A fully managed, stress-free international experience, handling every aspect of the journey with precision and care</p>
                </div>
                <MarqueeSlider speed="60s" itemWidth="320px">
                    <div className="exp-card fade-in">
                        <div className="icon">&#9992;&#65039;</div>
                        <div>
                            <h4>Travel Arrangements</h4>
                            <p>International and domestic travel coordination for a seamless journey.</p>
                        </div>
                    </div>
                    <div className="exp-card fade-in">
                        <div className="icon">&#127976;</div>
                        <div>
                            <h4>Comfortable Accommodation</h4>
                            <p>Safe and comfortable stays throughout the program duration.</p>
                        </div>
                    </div>
                    <div className="exp-card fade-in">
                        <div className="icon">&#127860;</div>
                        <div>
                            <h4>Nutritious Meals</h4>
                            <p>Quality meals provided throughout the entire program.</p>
                        </div>
                    </div>
                    <div className="exp-card fade-in">
                        <div className="icon">&#128214;</div>
                        <div>
                            <h4>Academic Coordination</h4>
                            <p>Full coordination with partner institutions for a rich academic experience.</p>
                        </div>
                    </div>
                    <div className="exp-card fade-in">
                        <div className="icon">&#129309;</div>
                        <div>
                            <h4>On-Ground Mentorship</h4>
                            <p>Dedicated support and mentorship throughout the program.</p>
                        </div>
                    </div>
                    <div className="exp-card fade-in">
                        <div className="icon">&#127963;&#65039;</div>
                        <div>
                            <h4>Cultural Activities &amp; City Tours</h4>
                            <p>Guided exploration of iconic landmarks, heritage sites, and innovation hubs.</p>
                        </div>
                    </div>
                </MarqueeSlider>
            </section>

            {/* HOLISTIC LEARNING */}
            <section className="holistic" id="holistic">
                <div className="section-header fade-in">
                    <h2>Learning Beyond Academics</h2>
                    <div className="accent-line"></div>
                    <p>Holistic development through cultural exchange and real-world exposure in every program</p>
                </div>
                <div className="holistic-content">
                    <MarqueeSlider speed="45s" itemWidth="260px">
                        <div className="holistic-item fade-in">
                            <div className="icon">&#128101;</div>
                            <div>
                                <h4>Academic Communities</h4>
                                <p>Engage with local students and academic communities for meaningful cross-cultural collaboration.</p>
                            </div>
                        </div>
                        <div className="holistic-item fade-in">
                            <div className="icon">&#128105;&#8205;&#127891;</div>
                            <div>
                                <h4>International Faculty</h4>
                                <p>Learn from international faculty and researchers at the forefront of their fields.</p>
                            </div>
                        </div>
                        <div className="holistic-item fade-in">
                            <div className="icon">&#127759;</div>
                            <div>
                                <h4>Cultural Immersion</h4>
                                <p>Experience diverse cultures, traditions, and lifestyles that broaden your worldview.</p>
                            </div>
                        </div>
                        <div className="holistic-item fade-in">
                            <div className="icon">&#127963;&#65039;</div>
                            <div>
                                <h4>Iconic Destinations</h4>
                                <p>Guided exploration of landmarks, heritage sites, innovation hubs, and major city attractions.</p>
                            </div>
                        </div>
                    </MarqueeSlider>
                </div>
            </section>

            {/* VISION & MISSION */}
            <section className="vision-mission" id="vision">
                <div className="section-header fade-in">
                    <h2>Our Vision &amp; Mission</h2>
                    <div className="accent-line"></div>
                </div>
                <div className="vm-grid">
                    <div className="vm-card vision fade-in">
                        <div className="icon">&#128171;</div>
                        <h3>Our Vision</h3>
                        <p>To become a global leader in EdTravel by creating transformative learning experiences that combine education, innovation, and cultural exploration.</p>
                    </div>
                    <div className="vm-card mission fade-in">
                        <div className="icon">&#127919;</div>
                        <h3>Our Mission</h3>
                        <ul>
                            <li>Global exposure across continents</li>
                            <li>Practical, real-world knowledge</li>
                            <li>Cultural intelligence &amp; awareness</li>
                            <li>Career-ready professional skills</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* WHY US */}
            <section className="why-us" id="why-us">
                <div className="section-header fade-in">
                    <h2>Why ZenWave Education?</h2>
                    <div className="accent-line"></div>
                </div>
                <MarqueeSlider speed="40s" itemWidth="240px">
                    <div className="why-card fade-in">
                        <div className="icon">&#127758;</div>
                        <h4>Global Collaborations</h4>
                        <p>University and industry partnerships worldwide</p>
                    </div>
                    <div className="why-card fade-in">
                        <div className="icon">&#128736;&#65039;</div>
                        <h4>Experience-Driven</h4>
                        <p>Practical, hands-on learning model</p>
                    </div>
                    <div className="why-card fade-in">
                        <div className="icon">&#128737;&#65039;</div>
                        <h4>Safety First</h4>
                        <p>Strong focus on student safety and comfort</p>
                    </div>
                    <div className="why-card fade-in">
                        <div className="icon">&#9989;</div>
                        <h4>Zero Hassle</h4>
                        <p>End-to-end execution with complete support</p>
                    </div>
                    <div className="why-card fade-in">
                        <div className="icon">&#10024;</div>
                        <h4>Unique Blend</h4>
                        <p>Education, travel, and culture combined</p>
                    </div>
                </MarqueeSlider>
            </section>

            {/* CONTACT */}
            <section className="contact" id="contact">
                <div className="section-header fade-in">
                    <h2>Get in Touch</h2>
                    <div className="accent-line"></div>
                    <p>Ready to start your global learning journey? Reach out to us today.</p>
                </div>
                <div className="contact-grid">
                    <div className="contact-info fade-in">
                        <h3>Contact Information</h3>
                        <p>We'd love to hear from you. Whether you have questions about our programs or want to start planning your EdTravel experience, feel free to reach out.</p>
                        <div className="contact-item">
                            <div className="icon">&#128222;</div>
                            <div>
                                <span>Phone</span><br />
                                <a href="tel:+918072462490">+91 8072462490</a>
                            </div>
                        </div>
                        <div className="contact-item">
                            <div className="icon">&#9993;&#65039;</div>
                            <div>
                                <span>Email</span><br />
                                <a href="mailto:zenwaveeducation@gmail.com">zenwaveeducation@gmail.com</a>
                            </div>
                        </div>
                    </div>
                    <div className="contact-form fade-in">
                        <h3>Send us a Message</h3>
                        <form ref={form} id="contactForm" onSubmit={handleContactSubmit}>
                            <div className="form-group">
                                <input type="text" name="name" placeholder="Your Full Name" required />
                            </div>
                            <div className="form-group">
                                <input type="email" name="email" placeholder="Your Email Address" required />
                            </div>
                            <div className="form-group">
                                <input type="text" name="subject" placeholder="Subject" />
                            </div>
                            <div className="form-group">
                                <textarea name="message" placeholder="Your Message" required></textarea>
                            </div>
                            <button type="submit" className="btn-submit">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer>
                <div className="footer-top">
                    <div className="footer-brand">
                        <img src="/logo.jpeg" alt="ZenWave Education" />
                        <p>Transforming traditional learning by taking education beyond classrooms and across international borders.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#services">Programs</a></li>
                            <li><a href="#experience">Experience</a></li>
                            <li><a href="#why-us">Why Us</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Programs</h4>
                        <ul>
                            <li><a href="#services">Workshops &amp; Certifications</a></li>
                            <li><a href="#services">Research Exposure</a></li>
                            <li><a href="#services">Internships</a></li>
                            <li><a href="#services">Higher Education Pathways</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Contact</h4>
                        <ul>
                            <li><a href="tel:+918072462490">+91 8072462490</a></li>
                            <li><a href="mailto:zenwaveeducation@gmail.com">zenwaveeducation@gmail.com</a></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 ZenWave Education. All rights reserved. | Learn Globally. Experience Deeply. Grow Limitlessly.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;

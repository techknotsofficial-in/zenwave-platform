import React from 'react';
import './MobilityProgram.css';
import MarqueeSlider from './MarqueeSlider';

const MobilityProgram = () => {
  return (
    <div className="mobility-program-container">
      {/* 🔥 HERO */}
      <section className="mobility-hero">
        <div className="mobility-hero-content">
          <h1>Academic <span>Mobility</span> Program</h1>
          <p>Experience real-world learning at CHRIST University, Bangalore</p>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="mobility-section">
        <div className="mobility-section-title">
          <h2>Program Overview</h2>
          <div className="mobility-accent"></div>
        </div>

        <MarqueeSlider speed="50s" itemWidth="300px">
          <div className="mobility-card">
            <h3>🎯 Objectives</h3>
            <ul>
              <li>Hands-on academic exposure</li>
              <li>Skills in Data Analytics, IoT & Cybersecurity</li>
              <li>Industry-ready competencies</li>
              <li>Collaboration with CHRIST University</li>
            </ul>
          </div>

          <div className="mobility-card">
            <h3>💡 Highlights</h3>
            <ul>
              <li>Power BI Workshop</li>
              <li>IoT Hands-on Training</li>
              <li>Cybersecurity Workshop</li>
              <li>Bangalore & Mysore exposure</li>
            </ul>
          </div>

          <div className="mobility-card">
            <h3>🧠 Learning</h3>
            <ul>
              <li>Dashboard creation</li>
              <li>IoT system development</li>
              <li>Cybersecurity awareness</li>
              <li>Real-time projects</li>
            </ul>
          </div>

          <div className="mobility-card">
            <h3>🌍 Cultural Exposure</h3>
            <ul>
              <li>Bangalore Palace</li>
              <li>ISKCON Temple</li>
              <li>Lalbagh Garden</li>
              <li>Mysore Palace</li>
            </ul>
          </div>

          <div className="mobility-card">
            <h3>🏆 Outcomes</h3>
            <ul>
              <li>Certification-level exposure</li>
              <li>Networking opportunities</li>
              <li>Industry readiness</li>
              <li>Internship opportunities</li>
            </ul>
          </div>
        </MarqueeSlider>

        {/* CTA */}
        <div className="mobility-cta">
          <a href="#" className="mobility-btn">Enquire Now</a>
        </div>
      </section>
    </div>
  );
};

export default MobilityProgram;

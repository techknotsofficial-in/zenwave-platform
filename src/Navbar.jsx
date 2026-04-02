import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [isNavActive, setIsNavActive] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleNav = () => setIsNavActive(!isNavActive);
    const closeNav = () => setIsNavActive(false);

    return (
        <nav id="navbar" className={`global-nav ${isScrolled ? 'scrolled' : ''}`}>
            <Link to="/" className="nav-logo" onClick={closeNav}>
                <img src="/logo.jpeg" alt="ZenWave Education Logo" />
                <span>ZenWave Education</span>
            </Link>
            <ul className={`nav-links ${isNavActive ? 'active' : ''}`} id="navLinks">
                <li><a href="/#about" onClick={closeNav}>About</a></li>
                <li><a href="/#services" onClick={closeNav}>Programs</a></li>
                <li><a href="/#experience" onClick={closeNav}>Experience</a></li>
                <li><a href="/#why-us" onClick={closeNav}>Why Us</a></li>
                <li><Link to="/program" onClick={closeNav} className="nav-cta">Mobility Program</Link></li>
            </ul>
            <button
                className={`hamburger ${isNavActive ? 'active' : ''}`}
                id="hamburger"
                aria-label="Menu"
                onClick={toggleNav}
            >
                <span></span><span></span><span></span>
            </button>
        </nav>
    );
};

export default Navbar;

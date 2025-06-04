
import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-content">
          <div className="navbar-logo">
            <h1 className="navbar-title">PowerPlatform Pro</h1>
          </div>
          
          <div className="navbar-desktop">
            <div className="navbar-links">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="navbar-link"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className="navbar-cta">
            <button className="navbar-button">
              Free Consultation
            </button>
          </div>

          <div className="navbar-mobile-toggle">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="mobile-menu-button"
            >
              {isOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mobile-menu">
            <div className="mobile-menu-content">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="mobile-menu-link"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="mobile-menu-cta">
                <button className="mobile-menu-button">
                  Free Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

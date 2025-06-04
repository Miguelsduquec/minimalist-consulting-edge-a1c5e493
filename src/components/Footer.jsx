
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3 className="footer-brand-title">Miguel's Power Platform Consulting</h3>
            <p className="footer-brand-description">
              Empowering businesses through Microsoft Power Platform and Dynamics 365 automation solutions. 
              Specializing in B2B consulting for Insurance, Finance, Healthcare, and Manufacturing.
            </p>
            <div className="footer-social">
              <div className="social-icon"></div>
              <div className="social-icon"></div>
              <div className="social-icon"></div>
            </div>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-section-title">Services</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Power Platform</a></li>
              <li><a href="#" className="footer-link">Dynamics 365</a></li>
              <li><a href="#" className="footer-link">AI Integration</a></li>
              <li><a href="#" className="footer-link">Center of Excellence</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-section-title">Contact</h4>
            <ul className="footer-contact">
              <li>miguel@powerplatformconsulting.com</li>
              <li>+351 XXX XXX XXX</li>
              <li>Portugal & EU</li>
              <li>Remote & On-site</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Miguel's Power Platform Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

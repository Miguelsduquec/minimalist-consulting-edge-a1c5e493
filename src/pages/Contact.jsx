
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted');
  };

  return (
    <div className="contact-page">
      <Navbar />
      
      <section className="contact-hero">
        <div className="contact-hero-container">
          <h1 className="contact-hero-title">Get In Touch</h1>
          <p className="contact-hero-description">
            Ready to transform your business? Let's discuss how we can help you 
            achieve your goals and drive sustainable growth.
          </p>
        </div>
      </section>

      <section className="contact-content">
        <div className="contact-content-container">
          <div className="contact-form-section">
            <div className="contact-form-card">
              <h2 className="contact-form-title">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName" className="form-label">First Name *</label>
                    <input
                      id="firstName"
                      type="text"
                      required
                      className="form-input"
                      placeholder="John"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName" className="form-label">Last Name *</label>
                    <input
                      id="lastName"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="john@company.com"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="company" className="form-label">Company</label>
                  <input
                    id="company"
                    type="text"
                    className="form-input"
                    placeholder="Your Company Name"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="service" className="form-label">Service Interest</label>
                  <select id="service" className="form-select">
                    <option value="">Select a service</option>
                    <option value="strategic">Strategic Planning</option>
                    <option value="digital">Digital Transformation</option>
                    <option value="operational">Operational Excellence</option>
                    <option value="change">Change Management</option>
                    <option value="management">Management Consulting</option>
                    <option value="industry">Industry-Specific Solutions</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message *</label>
                  <textarea
                    id="message"
                    required
                    className="form-textarea"
                    placeholder="Tell us about your project and how we can help..."
                    rows="4"
                  ></textarea>
                </div>
                
                <button type="submit" className="form-submit-button">
                  Send Message
                  <span className="button-arrow">→</span>
                </button>
              </form>
            </div>
          </div>

          <div className="contact-info-section">
            <div className="contact-info-card">
              <h3 className="contact-info-title">Contact Information</h3>
              <div className="contact-info-item">
                <h4 className="contact-info-label">Email</h4>
                <p className="contact-info-value">contact@consultpro.com</p>
              </div>
              <div className="contact-info-item">
                <h4 className="contact-info-label">Phone</h4>
                <p className="contact-info-value">+1 (555) 123-4567</p>
              </div>
              <div className="contact-info-item">
                <h4 className="contact-info-label">Address</h4>
                <p className="contact-info-value">
                  123 Business Avenue<br />
                  New York, NY 10001<br />
                  United States
                </p>
              </div>
              <div className="contact-info-item">
                <h4 className="contact-info-label">Business Hours</h4>
                <p className="contact-info-value">
                  Monday - Friday: 9:00 AM - 6:00 PM<br />
                  Saturday: 10:00 AM - 2:00 PM<br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            <div className="consultation-card">
              <h3 className="consultation-title">Schedule a Free Consultation</h3>
              <p className="consultation-description">
                Get expert advice tailored to your business needs. Book a 30-minute 
                consultation with our senior consultants.
              </p>
              <button className="consultation-button">Book Consultation</button>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-map">
        <div className="contact-map-container">
          <div className="map-placeholder">
            <p>Interactive Map Coming Soon</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;

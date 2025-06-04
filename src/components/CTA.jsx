
import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta">
      <div className="cta-container">
        <h2 className="cta-title">
          Ready to Automate Your Business Processes?
        </h2>
        <p className="cta-description">
          Let's discuss how Power Platform and Dynamics 365 can transform your operations. 
          Schedule a free consultation to explore your automation opportunities.
        </p>
        <div className="cta-buttons">
          <button className="cta-button-primary">
            Get Free Consultation
            <span className="button-arrow">→</span>
          </button>
          <button className="cta-button-secondary">
            View Service Packages
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;

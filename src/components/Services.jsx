
import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      title: "Power Platform Consulting",
      description: "Comprehensive Microsoft Power Platform solutions to automate and optimize your business processes.",
      features: ["Power Automate Workflows", "Custom Power Apps", "Power BI Dashboards", "Power Virtual Agents"]
    },
    {
      title: "Dynamics 365 Consulting",
      description: "Transform your customer relationships and business operations with tailored Dynamics 365 solutions.",
      features: ["Sales & Customer Service", "Business Central ERP", "CRM Optimization", "Process Automation"]
    },
    {
      title: "AI Integration",
      description: "Leverage AI Builder and Azure services to incorporate intelligent capabilities into your workflows.",
      features: ["Form Processing", "Predictive Analytics", "AI-Powered Chatbots", "Document Intelligence"]
    },
    {
      title: "Center of Excellence (CoE)",
      description: "Establish governance frameworks and best practices for sustainable Power Platform adoption.",
      features: ["Governance Framework", "Best Practices", "Training Programs", "Compliance Management"]
    }
  ];

  return (
    <section className="services">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">Our Specialized Services</h2>
          <p className="services-subtitle">
            Expert Power Platform and Dynamics 365 consulting tailored to your industry needs
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-card-header">
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-description">{service.description}</p>
              </div>
              <div className="service-card-content">
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="service-feature">
                      <span className="feature-bullet"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="service-button">
                  Learn More
                  <span className="button-arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <button className="services-cta-button">Schedule a Free Consultation</button>
        </div>
      </div>
    </section>
  );
};

export default Services;


import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Services.css';

const Services = () => {
  const servicePackages = [
    {
      title: "Starter Package",
      description: "Perfect for small automation projects and getting started with Power Platform.",
      details: [
        "Assessment of current processes",
        "Single automated workflow implementation",
        "Basic Power Apps solution",
        "Documentation and training",
        "1-week delivery timeline"
      ],
      price: "€1,000",
      duration: "1 week"
    },
    {
      title: "Professional Package",
      description: "Comprehensive solution for medium-scale automation and integration needs.",
      details: [
        "Multiple workflow automation",
        "Custom Power Apps development",
        "Power BI dashboard creation",
        "Integration with existing systems",
        "Training and documentation"
      ],
      price: "€4,000",
      duration: "1 month"
    },
    {
      title: "Enterprise Package",
      description: "Complete automation strategy with AI integration and governance framework.",
      details: [
        "Comprehensive automation strategy",
        "Center of Excellence setup",
        "AI integration with AI Builder",
        "Governance framework implementation",
        "Ongoing support and optimization"
      ],
      price: "€12,000",
      duration: "3 months"
    }
  ];

  const services = [
    {
      title: "Power Platform Consulting",
      description: "End-to-end Power Platform solutions to streamline your business processes.",
      features: [
        "Power Automate: Automated workflows and process optimization",
        "Power Apps: Custom business applications",
        "Power BI: Interactive dashboards and analytics",
        "Power Virtual Agents: AI-powered chatbots"
      ]
    },
    {
      title: "Dynamics 365 Implementation",
      description: "Transform your customer relationships and business operations.",
      features: [
        "Sales & Customer Service optimization",
        "Business Central ERP implementation",
        "CRM customization and integration",
        "Data migration and training"
      ]
    },
    {
      title: "AI Integration Services",
      description: "Leverage artificial intelligence to enhance your business processes.",
      features: [
        "AI Builder implementation",
        "Form processing automation",
        "Predictive analytics solutions",
        "Document intelligence integration"
      ]
    }
  ];

  return (
    <div className="services-page">
      <Navbar />
      
      <section className="services-hero">
        <div className="services-hero-container">
          <h1 className="services-hero-title">
            Power Platform & Dynamics 365 Services
          </h1>
          <p className="services-hero-description">
            Specialized consulting services for businesses with €10M+ revenue. 
            Expert automation solutions for Insurance, Finance, Healthcare, and Manufacturing sectors.
          </p>
          <button className="services-hero-button">
            Get Free Consultation
            <span className="button-arrow">→</span>
          </button>
        </div>
      </section>

      <section className="service-packages">
        <div className="service-packages-container">
          <div className="service-packages-header">
            <h2 className="service-packages-title">Service Packages</h2>
            <p className="service-packages-subtitle">
              Choose the package that best fits your automation needs and business goals
            </p>
          </div>

          <div className="packages-grid">
            {servicePackages.map((pkg, index) => (
              <div key={index} className={`package-card ${index === 1 ? 'featured' : ''}`}>
                <div className="package-header">
                  <h3 className="package-title">{pkg.title}</h3>
                  <p className="package-description">{pkg.description}</p>
                  <div className="package-price">
                    <span className="price">{pkg.price}</span>
                    <span className="duration">/ {pkg.duration}</span>
                  </div>
                </div>
                <div className="package-content">
                  <ul className="package-features">
                    {pkg.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="package-feature">
                        <span className="feature-bullet"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <button className={`package-button ${index === 1 ? 'primary' : 'secondary'}`}>
                    Choose Package
                    <span className="button-arrow">→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="detailed-services">
        <div className="detailed-services-container">
          <div className="detailed-services-header">
            <h2 className="detailed-services-title">Specialized Consulting Areas</h2>
            <p className="detailed-services-subtitle">
              Deep expertise in Microsoft technologies tailored to your industry
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div key={index} className="service-card">
                <div className="service-header">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>
                <div className="service-content">
                  <ul className="service-features">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="service-feature">
                        <span className="feature-bullet"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="detailed-services-cta">
            <button className="services-button">Discuss Your Requirements</button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;


import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './About.css';

const About = () => {
  const expertise = [
    {
      area: "Telecommunications",
      duration: "2 years in Germany",
      description: "Strong foundation in enterprise communications"
    },
    {
      area: "RPA Development", 
      duration: "2 years with UiPath",
      description: "Process automation and workflow optimization"
    },
    {
      area: "Power Platform",
      duration: "3 years specialization",
      description: "Microsoft Power Platform and Azure services expert"
    }
  ];

  return (
    <div className="about-page">
      <Navbar />
      
      <section className="about-hero">
        <div className="about-hero-container">
          <h1 className="about-hero-title">About Miguel</h1>
          <p className="about-hero-description">
            Electrical Engineer with specialized expertise in Microsoft Power Platform, 
            Dynamics 365, and AI integration. Passionate about automating business processes 
            and empowering organizations through technology.
          </p>
          <button className="about-hero-button">
            Schedule a Meeting
            <span className="button-arrow">→</span>
          </button>
        </div>
      </section>

      <section className="about-vision">
        <div className="about-vision-container">
          <div className="about-vision-content">
            <div className="about-vision-text">
              <h2 className="about-vision-title">Vision & Mission</h2>
              <div className="vision-item">
                <h3 className="vision-subtitle">Vision</h3>
                <p className="vision-description">
                  To empower businesses by automating processes and integrating AI solutions, 
                  enhancing efficiency and innovation across all sectors.
                </p>
              </div>
              <div className="vision-item">
                <h3 className="vision-subtitle">Mission</h3>
                <p className="vision-description">
                  To provide expert consulting services in Power Platform and Dynamics 365, 
                  delivering tailored automation and AI integration solutions to B2B clients 
                  with revenues exceeding €10 million.
                </p>
              </div>
              <button className="vision-button">View My Services</button>
            </div>
            <div className="about-image-placeholder">
              <p>Professional Profile Image</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-experience">
        <div className="about-experience-container">
          <div className="about-experience-header">
            <h2 className="about-experience-title">Professional Experience</h2>
            <p className="about-experience-subtitle">
              A proven track record in automation, development, and Microsoft technologies
            </p>
          </div>

          <div className="expertise-grid">
            {expertise.map((item, index) => (
              <div key={index} className="expertise-card">
                <h3 className="expertise-title">{item.area}</h3>
                <p className="expertise-duration">{item.duration}</p>
                <p className="expertise-description">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="about-experience-cta">
            <button className="experience-button">Start Your Project</button>
          </div>
        </div>
      </section>

      <section className="about-skills">
        <div className="about-skills-container">
          <h2 className="about-skills-title">Technical Expertise</h2>
          
          <div className="skills-grid">
            <div className="skill-item">
              <h3 className="skill-title">Power Platform</h3>
              <p className="skill-description">
                Power Automate, Power Apps, Power BI, Power Virtual Agents
              </p>
            </div>
            <div className="skill-item">
              <h3 className="skill-title">Dynamics 365</h3>
              <p className="skill-description">
                Sales, Customer Service, Business Central
              </p>
            </div>
            <div className="skill-item">
              <h3 className="skill-title">Azure Services</h3>
              <p className="skill-description">
                Logic Apps, Azure Functions, AI Builder
              </p>
            </div>
            <div className="skill-item">
              <h3 className="skill-title">Development</h3>
              <p className="skill-description">
                JavaScript, React, Web Development
              </p>
            </div>
          </div>

          <button className="skills-button">
            Discuss Your Project
            <span className="button-arrow">→</span>
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

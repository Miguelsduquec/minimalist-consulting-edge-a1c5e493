
import React from 'react';
import './Stats.css';

const Stats = () => {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "3", label: "Technology Platforms" },
    { value: "B2B", label: "Specialized Focus" },
    { value: "€10M+", label: "Client Revenue Range" }
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        <div className="stats-header">
          <h2 className="stats-title">
            Proven Expertise in Microsoft Technologies
          </h2>
          <p className="stats-subtitle">
            Specializing in Power Platform, Dynamics 365, and Azure integrations
          </p>
        </div>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

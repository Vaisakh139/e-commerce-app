import React from "react";
import "./About.css";

const About: React.FC = () => {
  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Us</h1>
        <p>We build modern, scalable, and intelligent digital experiences.</p>
      </section>

      {/* Mission & Vision */}
      <section className="about-cards">
        <div className="about-card">
          <h2>Our Mission</h2>
          <p>
            To empower businesses with innovative technology solutions that drive 
            growth, efficiency, and long-term success.
          </p>
        </div>

        <div className="about-card">
          <h2>Our Vision</h2>
          <p>
            To become a globally recognized technology partner known for 
            excellence, creativity, and customer satisfaction.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why">
        <h2>Why Choose Us?</h2>
        <ul className="about-why-desc">
          <li>✔ Experienced & passionate development team</li>
          <li>✔ Modern tech stack for future-ready solutions</li>
          <li>✔ Scalable, secure, and high-performing apps</li>
          <li>✔ Transparent communication & on-time delivery</li>
          <li>✔ Excellent support and long-term partnership</li>
        </ul>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          {/* Sample team members */}
          {[1, 2, 3].map((member) => (
            <div className="team-card" key={member}>
              <img
                src="https://via.placeholder.com/120"
                alt="Team Member"
              />
              <h3>John Doe</h3>
              <p>Full Stack Developer</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;

import React from "react";
import "./Contact.css";

const Contact: React.FC = () => {
  return (
    <div className="contact-container">

      {/* Hero Section */}
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’re here to help. Reach out anytime!</p>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info">
        <div className="contact-card">
          <h3>Email</h3>
          <p>support@mywebsite.com</p>
        </div>

        <div className="contact-card">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>

        <div className="contact-card">
          <h3>Address</h3>
          <p>123, Tech Street, Bengaluru, India</p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="contact-form-section">
        <h2>Send us a Message</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" required />
          <textarea placeholder="Your Message" rows={5} required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>

      {/* Map Section */}
      <section className="contact-map">
        <h2>Our Location</h2>

        <div className="map-frame">
          <iframe
            title="map"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.680303610297!2d77.5946!3d12.9344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15d4e2f4a061%3A0x2acb44a040b88001!2sBengaluru!5e0!3m2!1sen!2sin!4v1639146543210">
          </iframe>
        </div>
      </section>

    </div>
  );
};

export default Contact;

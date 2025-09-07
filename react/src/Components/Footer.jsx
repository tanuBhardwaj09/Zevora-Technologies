import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">Zevora Technologies</div>
          <p className="footer-about">
            &copy; 2024 Zevora Technologies. All rights reserved. | Empowering Careers with Future-Ready Skills
          </p>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#Services">Services</a></li>
            <li><a href="#training">IT-Development</a></li>
            <li><a href="#contact">Contact-Us</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Contact Info</h3>
          <div className="footer-contact">
            <p><i className="fas fa-map-marker-alt"></i> 123 Delhi, Creative City</p>
            <p><i className="fas fa-phone"></i> +1 (234) 567-8901</p>
            <p><i className="fas fa-envelope"></i> email@gmail.com</p>
            <p><i className="fas fa-clock"></i> Mon-Fri: 9AM - 5PM</p>
          </div>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-heading">Newsletter</h3>
          <p>Subscribe to our newsletter for updates and offers</p>
          <form className="newsletter-form">
            <input type="email" className="newsletter-input" placeholder="Your Email Address" />
            <button type="submit" className="newsletter-btn">Subscribe</button>
          </form>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Zevora Technologies. All rights reserved. | Empowering Careers with Future-Ready Skills <span className="heart">❤</span> by Techologies Team. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
import React from "react";
import Logo from "../assets/logo.png"; // adjust path as needed


function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title">
          <h2>About Zevora Technologies</h2>
          <p>
            A global technology solutions company offering education, consulting,
            and training services in emerging technologies
          </p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <p>
              Zevora Technologies is a global technology solutions company
              offering education, consulting, and training services in emerging
              technologies. With a team of industry experts, we provide practical
              learning experiences that bridge the gap between academic knowledge
              and real-world application.
            </p>
            <p>
              Our comprehensive approach to education ensures that every learner
              receives not just theoretical knowledge, but hands-on experience
              that translates directly into career success.
            </p>
          </div>

          {/* 🔹 Visual Logo Section */}
          <div className="about-visual">
            <img
              src={Logo}
              alt="Zevora Technologies Logo"
              className="about-logo"
            />
          </div>
        </div>

        {/* 🔹 Features Section */}
        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">👨‍💻</div>
            <h3>Industry-Expert Trainers</h3>
            <p>
              Learn from professionals with real-world experience in top tech
              companies
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛠️</div>
            <h3>Hands-on Learning</h3>
            <p>
              Work on real projects that build your portfolio and practical
              skills
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Career Guidance</h3>
            <p>
              Get personalized career support and industry-recognized
              certifications
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Flexible Learning</h3>
            <p>
              Choose between online and offline modes to fit your schedule
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;


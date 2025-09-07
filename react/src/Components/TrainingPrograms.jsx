import React from "react";
import { Link } from "react-router-dom";
import { FaShieldAlt, FaRobot, FaCloud, FaLaptopCode } from "react-icons/fa";

const TrainingPrograms = () => {
  const programs = [
    {
      id: "cybersecurity",
      icon: <FaShieldAlt />,
      title: "Cybersecurity Training",
      desc: "Learn how to protect digital assets from cyber threats with comprehensive security training.",
      topics: "Ethical Hacking, Network Security, Vulnerability Assessment, Incident Response",
    },
    {
      id: "prompt",
      icon: <FaRobot />,
      title: "Prompt Engineering",
      desc: "Master the art of designing AI-driven prompts for models like ChatGPT and other AI systems.",
      topics: "AI Fundamentals, Prompt Design Techniques, Workflow Automation, Real-world Applications",
    },
    {
      id: "cloud",
      icon: <FaCloud />,
      title: "Cloud Computing",
      desc: "Build expertise in cloud platforms like AWS, Azure, and Google Cloud with hands-on experience.",
      topics: "Cloud Architecture, Virtualization, Storage, DevOps Integration",
    },
    {
      id:"fullstack",
      icon: <FaLaptopCode />,
      title: "Full Stack Development",
      desc: "Learn to build end-to-end web applications with modern technologies and frameworks.",
      topics: "Frontend (HTML, CSS, JS, React), Backend (Node.js/Python/Java), Databases (SQL/MongoDB)",
    },
  ];

  return (
    <section id="training" className="training">
      <div className="container">
        <div className="section-title">
          <h2>Our Training Programs</h2>
          <p>Industry-leading courses designed to prepare you for the future of technology</p>
        </div>

        <div className="programs-grid">
          {programs.map((program, index) => (
            <Link to={`/program/${program.id}`} className="program-card-link" key={index}>
              <div className="program-card">
                <div className="program-icon">{program.icon}</div>
                <h3>{program.title}</h3>
                <p>{program.desc}</p>
                <div className="topics">
                  <strong>Topics:</strong> {program.topics}
                </div>
                <div className="view-details">View Details →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingPrograms;

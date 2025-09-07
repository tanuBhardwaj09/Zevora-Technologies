import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { FaShieldAlt, FaRobot, FaCloud, FaLaptopCode, FaArrowLeft } from "react-icons/fa";

const ProgramDetail = () => {
  const { id } = useParams();

  const programDetails = {
    cybersecurity: {
      icon: <FaShieldAlt className="detail-icon" />,
      title: "Cybersecurity Training",
      desc: "This course covers everything from ethical hacking to securing enterprise systems against modern cyber threats.",
      fullDesc: "Our Cybersecurity Training program provides a comprehensive curriculum designed to equip you with the skills needed to protect digital assets from evolving cyber threats. Through hands-on labs and real-world scenarios, you'll learn to identify vulnerabilities, implement security measures, and respond to incidents effectively.",
      topics: [
        "Ethical Hacking and Penetration Testing",
        "Network Security and Defense Strategies",
        "Vulnerability Assessment and Management",
        "Incident Response and Digital Forensics",
        "Security Governance and Compliance",
        "Cryptography and Secure Communications"
      ],
      duration: "12 weeks",
      level: "Intermediate to Advanced",
      price: "$899",
      color: "#3498db"
    },
    prompt: {
      icon: <FaRobot className="detail-icon" />,
      title: "Prompt Engineering",
      desc: "Learn to design powerful AI prompts to maximize outputs from models like ChatGPT, Gemini, and LLaMA.",
      fullDesc: "Prompt Engineering is a cutting-edge field that focuses on designing effective inputs for AI models to generate desired outputs...",
      topics: [
        "AI Fundamentals and Model Architectures",
        "Advanced Prompt Design Techniques",
        "Workflow Automation with AI",
        "Real-world Applications and Use Cases",
        "Optimizing Prompts for Different AI Models",
        "Ethical Considerations in Prompt Engineering"
      ],
      duration: "8 weeks",
      level: "Beginner to Intermediate",
      price: "$699",
      color: "#9b59b6"
    },
    cloud: {
      icon: <FaCloud className="detail-icon" />,
      title: "Cloud Computing",
      desc: "Gain hands-on experience with AWS, Azure, and GCP cloud platforms.",
      fullDesc: "Cloud Computing has revolutionized how businesses operate and scale...",
      topics: [
        "Cloud Architecture and Service Models",
        "Virtualization and Containerization",
        "Cloud Storage and Database Solutions",
        "DevOps Integration and CI/CD Pipelines",
        "Cloud Security and Identity Management",
        "Serverless Computing and Microservices"
      ],
      duration: "10 weeks",
      level: "Intermediate",
      price: "$799",
      color: "#f39c12"
    },
    fullstack: {
      icon: <FaLaptopCode className="detail-icon" />,
      title: "Full Stack Development",
      desc: "Become a complete developer by mastering frontend, backend, and databases.",
      fullDesc: "Full Stack Development remains one of the most sought-after skills...",
      topics: [
        "Frontend Development (HTML, CSS, JavaScript)",
        "React.js and Modern UI Frameworks",
        "Backend Development with Node.js/Python/Java",
        "Database Management (SQL and MongoDB)",
        "RESTful API Design and Development",
        "Deployment and DevOps Practices"
      ],
      duration: "14 weeks",
      level: "Beginner to Advanced",
      price: "$999",
      color: "#1abc9c"
    },
  };

  const program = programDetails[id];

  if (!program) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="program-detail">
      <div className="container">
        <Link to="/" className="back-btn">
          <FaArrowLeft /> Back to Programs
        </Link>
        
        <div className="program-detail-card" style={{ "--accent-color": program.color }}>
          <div className="program-detail-header">
            <div className="program-detail-icon">{program.icon}</div>
            <div className="program-detail-title">
              <h1>{program.title}</h1>
              <p className="program-detail-desc">{program.desc}</p>
            </div>
          </div>
          
          <div className="program-detail-content">
            <div className="program-detail-main">
              <h3>About This Program</h3>
              <p>{program.fullDesc}</p>
              
              <h3>Topics Covered</h3>
              <ul className="topics-list">
                {program.topics.map((topic, index) => (
                  <li key={index}>{topic}</li>
                ))}
              </ul>
            </div>
            
            <div className="program-detail-sidebar">
              <div className="program-info-box">
                <h4>Program Details</h4>
                <div className="info-item">
                  <span className="info-label">Duration:</span>
                  <span className="info-value">{program.duration}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Level:</span>
                  <span className="info-value">{program.level}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Price:</span>
                  <span className="info-value">{program.price}</span>
                </div>
              </div>
              
              <div className="action-buttons">
                {/* <button className="enroll-btn">Enroll Now</button> */}
                <Link to="/register" className="enroll-btn">Register Now</Link>
                <a href={`/syllabus/${id}.pdf`} className="outline-btn" download>
                  Download Syllabus
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;

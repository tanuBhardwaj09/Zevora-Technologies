import React, { useState } from "react";
import { 
  FaMobile, FaHandshake, FaUsers,
  FaGlobe, FaChalkboardTeacher,
  FaLaptopCode
} from 'react-icons/fa';
import { FaUserGraduate } from 'react-icons/fa';


function Service() {
  const services = [
    {
      id: 0,
      title: "IT DEVELOPMENT",
      desc: "Best IT Development Company in India Zevora Technologies unwavering dedication to delivering exceptional software development solutions is unmatched. With over two decades of experience in the industry, we've honed a strategic IT development methodology that prioritizes efficiency and innovation. By leveraging our wealth of expertise and staying at the forefront of industry trends, we guarantee the delivery of secure, high-performing, and user-friendly software solutions.",
      icon: <FaLaptopCode />,
      img: "https://img.freepik.com/free-photo/woman-working-computer-home_23-2148820548.jpg",
    },
    {
      id: 1,
      title: "ONLINE TRAINING",
      desc: "Best Online Training Online Training has become common since Covid-19, the pandemic struck and created havoc in our lives. In that period, though we had been locked inside our houses we could connect with others through the world through digital media. Corona Age became the period when Online Training became an essential part of everyone's lives. CETPA, the best training institute, offers online training in various technologies like Software Testing, JAVA, AutoCAD, CNC, and STAAD.pro, PLC and SCADA, VLSI, Networking, Embedded system training, Cloud Computing, SEO, Digital Marketing, and more. ",
      icon: <FaChalkboardTeacher />,
      img: "https://img.freepik.com/free-photo/online-education-concept_23-2148916554.jpg",
    },
    {
      id: 2,
      title: "OVERSEAS TRAINING",
      desc: "Best Overseas Zevora Technologies Training is a training, development, and placement company that offers different technical training to specialized students and working professionals. It has helped many job seekers, corporate professionals, and learners to improve their technical and soft skills to become proficient professionals. CETPA, the best training company, provides excellent overseas training to fulfill the increasing demand for training in foreign countries",
      icon: <FaUserGraduate />,
      img: "https://img.freepik.com/free-photo/graduation-concept-with-students_23-2148524499.jpg",
    },
    {
      id: 3,
      title: "PLACEMENT SERVICES",
      desc: "Zevora Technologies  is the No.1 training company providing 100% Placement assistance to students. Zevora Technologies records an average of placing more than 5000 students in the best MNCs in a year. Zevora Technologies offers job-oriented training to all students, preparing them to grab a job soon after completing their training. The curricula of Zevora Technologies design training have been designed so efficiently to enable students to attain success through their goals. Zevora Technologies has a strong presence in Northern India in cities like Roorkee, Noida, Lucknow, and Dehradun. ",
      icon: <FaHandshake />,
      img: "https://img.freepik.com/free-photo/close-up-handshake-business-people_23-2148897283.jpg",
    },
    {
      id: 4,
      title: "PROFESSIONAL TRAINING",
      desc: "Corporate and professional training programs to sharpen your career and technical skills.",
      icon: <FaChalkboardTeacher />,
      img: "https://img.freepik.com/free-photo/business-training_23-2148904698.jpg",
    },
    {
      id: 5,
      title: "RECRUITMENT SERVICES",
      desc: "Helping companies recruit top talent through a structured and reliable recruitment process.",
      icon: <FaUsers />,
      img: "https://img.freepik.com/free-photo/job-interview-recruitment_23-2148916545.jpg",
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section id="Services"className="services-section">
      <h2 className="services-title">
        OUR <span>SERVICES</span>
      </h2>

      <div className="services-list">
        {services.map((s, i) => (
          <div
            key={s.id}
            className={`service-box ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            <div className="service-icon">{s.icon}</div>
            <h3>{s.title}</h3>
          </div>
        ))}
      </div>

      <div className="services-detail">
        <img src={services[active].img} alt={services[active].title} />
        <div className="detail-text">
          <h3>{services[active].title}</h3>
          <p>{services[active].desc}</p>
        </div>
      </div>
    </section>
  );
}

export default Service;
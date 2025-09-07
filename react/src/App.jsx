import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";

// Components
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Services from "./Components/Services";
import Contact from "./Components/Contact"
import Footer from "./Components/Footer";
import TrainingPrograms from "./Components/TrainingPrograms";
import ProgramDetail from "./Components/ProgramDetails";
import ScrollToTop from "./ScrollToTop";

// Pages
import Enquiry from "./Pages/Enquiry";
import Register from "./Pages/Register";

import "./App.css";

// ✅ Home Page as a separate component for clarity
function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <TrainingPrograms />
      <Contact/>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop /> {/* 🔥 should be here */}
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Static Pages */}
        <Route path="/about" element={<div><About /><Services /><TrainingPrograms /><Enquiry/><Hero /></div>}/>
        <Route path="/services" element={<div><Services /><TrainingPrograms /><Enquiry /><Hero /></div>} />
        <Route path="/trainingprograms" element={<div><TrainingPrograms /><Services /><Contact /><Hero /></div>} />
        <Route path="/contact" element={<div><Contact /><About /><Services /><TrainingPrograms /><Hero /></div>} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/register" element={<div><Register /><TrainingPrograms /><Services /><Contact /><Hero /></div>   } />

        {/* Dynamic Program Details */}
        <Route path="/program/:id" element={<ProgramDetail />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

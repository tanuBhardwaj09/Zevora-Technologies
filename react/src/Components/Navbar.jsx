// import React, { useEffect, useState } from "react";
// import { Link, useLocation } from "react-router-dom"; // ✅ useLocation imported
// import Logo from "../assets/logo.png";

// function Navbar() {
//   const [scrolled, setScrolled] = useState(false);
//   const location = useLocation(); // ✅ now available

//   // Change navbar background on scroll
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Scroll to top when route changes
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, [location]); // ✅ runs whenever route changes

//   return (
//     <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
//       <div className="nav-container">
//         {/* Logo */}
//         <Link to="/" className="logo">
//           <img src={Logo} alt="Zevora Technologies Logo" className="logo-img" />
//           <span className="logo-text">Zevora Technologies</span>
//         </Link>

//         {/* Nav Links */}
//         <ul className="nav-links">
//           <li className={location.pathname === "/" ? "active" : ""}>
//             <Link to="/">Home</Link>
//           </li>
//           <li className={location.pathname === "/about" ? "active" : ""}>
//             <Link to="/about">About</Link>
//           </li>
//           <li className={location.pathname === "/services" ? "active" : ""}>
//             <Link to="/services">Services</Link>
//           </li>
//           <li className={location.pathname === "/contact" ? "active" : ""}>
//             <Link to="/contact">Contact Us</Link>
//           </li>
//           <li className={location.pathname === "/trainingprograms" ? "active" : ""}>
//             <Link to="/trainingprograms">IT Development</Link>
//           </li>
//           <li className={location.pathname === "/register" ? "active" : ""}>
//             <Link to="/register">Registration</Link>
//           </li>
//         </ul>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;


import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/logo.png"; // adjust path if needed
// make sure this path is correct

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // close mobile menu & scroll top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <Link to="/" className="logo" aria-label="Home">
          <img src={Logo} alt="Zevora Technologies" className="logo-img" />
          <span className="logo-text">Zevora Technologies</span>
        </Link>

        {/* Desktop links */}
        <ul className="nav-links" role="menubar">
          <li role="none" className={location.pathname === "/" ? "active" : ""}>
            <Link role="menuitem" to="/">Home</Link>
          </li>
          <li role="none" className={location.pathname === "/about" ? "active" : ""}>
            <Link role="menuitem" to="/about">About</Link>
          </li>
          <li role="none" className={location.pathname === "/services" ? "active" : ""}>
            <Link role="menuitem" to="/services">Services</Link>
          </li>
          <li role="none" className={location.pathname === "/contact" ? "active" : ""}>
            <Link role="menuitem" to="/contact">Contact Us</Link>
          </li>
          <li role="none" className={location.pathname === "/trainingprograms" ? "active" : ""}>
            <Link role="menuitem" to="/trainingprograms">IT Development</Link>
          </li>
          <li role="none" className={location.pathname === "/register" ? "active" : ""}>
            <Link role="menuitem" to="/register">Registration</Link>
          </li>
        </ul>

        {/* Hamburger (mobile only) */}
        <button
          className="hamburger"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((s) => !s)}
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile dropdown (positioned under the navbar) */}
      <div className={`mobile-menu ${isOpen ? "active" : ""}`} role="menu" aria-hidden={!isOpen}>
        <Link to="/" className="mobile-link" role="menuitem">Home</Link>
        <Link to="/about" className="mobile-link" role="menuitem">About</Link>
        <Link to="/services" className="mobile-link" role="menuitem">Services</Link>
        <Link to="/contact" className="mobile-link" role="menuitem">Contact Us</Link>
        <Link to="/trainingprograms" className="mobile-link" role="menuitem">IT Development</Link>
        <Link to="/register" className="mobile-link" role="menuitem">Registration</Link>
      </div>
    </nav>
  );
}

export default Navbar;

import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">Pixora</div>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/Projects">Projects</a>
          <a href="/About">About</a>
          <a href="/Contact" className="contact-btn">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

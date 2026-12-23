import React from "react";
import { Link, NavLink } from "react-router-dom";
import CV from "../../assets/front_end_resume.pdf";

const ClassicNavbar = () => (
  <header className="classic-nav">
    <nav className="nav-pill" aria-label="Main">
      <Link to="/" className="nav-name">
        Aaron Bryant
      </Link>
      <NavLink to="/case-studies" className="nav-link ml-auto">
        Work
      </NavLink>
      <a href="#contact" className="nav-link">
        Contact
      </a>
      <a href={CV} target="_blank" rel="noopener noreferrer" className="nav-resume">
        Resume
      </a>
    </nav>
  </header>
);

export default ClassicNavbar;

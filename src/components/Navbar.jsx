import { useState } from "react";
import { FaBars, FaDownload, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <nav className="navbar">
      <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
        DB<span>.</span>
      </a>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        {links.map((link) => (
          <li key={link}>
            <a href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {link}
            </a>
          </li>
        ))}
      </ul>

      <a href="/resume.pdf" className="resume-btn" download>
        <FaDownload /> Resume
      </a>

      <button
        className="menu-btn"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
}

export default Navbar;

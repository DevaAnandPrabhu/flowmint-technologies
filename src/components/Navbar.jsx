
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath = window.location.pathname.toLowerCase();

  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Projects", "/projects"],
    ["Process", "/process"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="navbar">
      <a
        href="/"
        className="brand"
        onClick={() => setMenuOpen(false)}
      >
        <img
          src="/FlowMint%20Technologies%20Logo.png"
          alt="FlowMint Technologies"
          className="brand-logo"
        />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <div className="nav-pill">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={
                currentPath === href ? "nav-link active-link" : "nav-link"
              }
              aria-current={currentPath === href ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="/contact"
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Start a Project <ArrowUpRight size={17} />
        </a>
      </nav>
    </header>
  );
}

export default Navbar;

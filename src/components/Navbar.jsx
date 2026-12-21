
import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "How It Works", path: "/working" },
    { name: "Applications", path: "/applications" },
    { name: "Quiz", path: "/quiz" },
    { name: "Admin", path: "/admin" },
  ];

  return (
    <>
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 18px 6%;
          background: #ffffff;
          box-shadow: 0 3px 15px rgba(0,0,0,0.07);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .nav-logo {
          font-size: 25px;
          font-weight: 800;
          color: #123c69;
          text-decoration: none;
        }

        .nav-logo span {
          color: #168aad;
        }

        .nav-links {
          display: flex;
          gap: 30px;
        }

        .nav-links a {
          color: #334155;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          transition: 0.3s;
        }

        .nav-links a:hover,
        .nav-links a.active {
          color: #168aad;
        }

        .nav-links a.active {
          border-bottom: 2px solid #168aad;
          padding-bottom: 5px;
        }

        .menu-toggle {
          display: none;
          border: none;
          background: none;
          font-size: 26px;
          cursor: pointer;
        }

        @media(max-width: 768px) {
          .menu-toggle {
            display: block;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 65px;
            left: 0;
            width: 100%;
            background: white;
            flex-direction: column;
            align-items: center;
            padding: 25px 0;
          }

          .nav-links.open {
            display: flex;
          }
        }
      `}</style>

      <nav className="navbar">
        <NavLink to="/" className="nav-logo">
          Data<span>Locality</span>
        </NavLink>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
}

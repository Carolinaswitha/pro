import React, { useState, useEffect } from "react";
import "../style/Navbar.css";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [underlineStyle, setUnderlineStyle] = useState({});

  const menuItems = ["Home", "About", "Blog", "Contact Us", "Repair"];

  // Smooth scroll to section
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Update underline position when active item changes
  useEffect(() => {
    const activeItem = document.querySelector(".nav-item.active");
    if (activeItem) {
      setUnderlineStyle({
        width: activeItem.offsetWidth + "px",
        left: activeItem.offsetLeft + "px",
      });
    }
  }, [active]);

  return (
    <nav className="navbar">
      <div className="logo">Sky Mobiles</div>

      <ul className="nav-links">
        {menuItems.map((item) => (
          <li
            key={item}
            className={`nav-item ${active === item ? "active" : ""}`}
            onClick={() => {
              setActive(item);
              scrollToSection(item);
            }}
          >
            {item}
          </li>
        ))}

        <span className="underline" style={underlineStyle}></span>
      </ul>
    </nav>
  );
};

export default Navbar;

import React, { useEffect, useState } from "react";
import "../style/Header.css";

const Header = () => {
  const [typingIndex, setTypingIndex] = useState(0);
   const typingText = "Tablates And Phons Repair Service ";

  // Typing effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTypingIndex((prev) => {
        if (prev < typingText.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="header">
      <h1 className="header-title">Sky Mobiles</h1>
      <div className="typing">
        {typingText.slice(0, typingIndex)}
        <span className="cursor">|</span>
      </div>
      <div className="contact-info">
        <div>📍 Location: India, Tamilnadu</div>
        <div>📞 Phone: +91 9342931837</div>
        <div>✉️ Email: carolinaswitha69@gmail.com</div>
      </div>
    </header>
  );
};

export default Header;

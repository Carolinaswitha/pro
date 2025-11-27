import React, { useState } from "react";
import { FaUser, FaEnvelope, FaCommentDots } from "react-icons/fa";
import "../style/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    userEmail: "",
    userMessage: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! Your message has been sent.");
  };

  return (
    <section className="contact-section">
      <h2>Get in Touch</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <FaUser className="icon" />
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label>Full Name</label>
        </div>

        <div className="input-group">
          <FaEnvelope className="icon" />
          <input
            type="email"
            name="userEmail"
            value={formData.userEmail}
            onChange={handleChange}
            placeholder=" "
            required
          />
          <label>Email Address</label>
        </div>

        <div className="input-group">
          <FaCommentDots className="icon" />
          <textarea
            name="userMessage"
            value={formData.userMessage}
            onChange={handleChange}
            placeholder=" "
            required
          ></textarea>
          <label>Your Message</label>
        </div>

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
};

export default Contact;

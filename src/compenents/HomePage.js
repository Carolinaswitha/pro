import React from "react";
import "../style/HomePage.css";
import mobileImg from "../asserts/mob.jpg";
import tabletImg from "../asserts/tab.jpeg";
import laptopImg from "../asserts/OIPP.webp";

const services = [
  {
    title: "Mobiles Repair",
    description:
      "We provide comprehensive mobile repair services for all brands and models.  device is restored quickly and reliably. We use genuine parts and guarantee quality service, so your mobile works like new..",
    image: mobileImg,
  },
  {
    title: "Tablet Repair",
    description:
      "Our tablet repair services cover all major brands including iPad, Samsung, and more. We fix broken screens, battery issues, touch responsiveness problems, and software glitches. With o.",
    image: tabletImg,
  },
  {
    title: "Laptop and PC Repair",
    description:
      " We specialize in repairing laptops and desktops for personal and business use. Whether it’s hardware repair, software troubleshooting, or virus removal, our experts deliver reliable solutions. We handle everything from screen replacements and keyboard issues to system optimization and upgrades..",
    image: laptopImg,
  },
];

const HomePageServices = () => {
  return (
    <div className="services-section">
      <h1 className="services-title">What We Do</h1>
      <p className="services-subtitle">
        There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some
      </p>
      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img src={service.image} alt={service.title} className="service-img"/>
            <h2>{service.title}</h2>
            <p>{service.description}</p>
            <a href="#!" className="read-more">Read More →</a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePageServices;

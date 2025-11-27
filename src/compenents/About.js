// import React, { useRef } from "react";
// import "../style/About.css";
// import shopImg from "../asserts/rr.jpg"; // your shop image

// const services = [
//   { name: "Mobile Repair", level: "Screen replacement, battery replacement, software fixes" },
//   { name: "Tablet Repair", level: "Screen replacement, charging issues, software updates" },
//   { name: "Laptop Repair", level: "Hardware fixes, OS installation, performance tuning" },
//   { name: "Accessories", level: "Chargers, earphones, cases and more" },
// ];

// const milestones = [
//   { year: "2019", desc: "Started providing mobile repair services in the local area." },
//   { year: "2021", desc: "Expanded to tablets and laptops with professional technicians." },
//   { year: "2023", desc: "Served over 2000+ customers with high-quality repairs." },
// ];

// const About = () => {
//   const cardRefs = useRef([]);
//   const heroRef = useRef(null);

//   // Function for 3D tilt
//   const handleMouseMove = (e, ref) => {
//     const card = ref.current;
//     if (!card) return;

//     const rect = card.getBoundingClientRect();
//     const x = e.clientX - rect.left; // mouse X inside card
//     const y = e.clientY - rect.top;  // mouse Y inside card
//     const centerX = rect.width / 2;
//     const centerY = rect.height / 2;
//     const rotateX = ((y - centerY) / centerY) * 10; // max 10deg
//     const rotateY = ((x - centerX) / centerX) * 10;

//     card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
//   };

//   const handleMouseLeave = (ref) => {
//     const card = ref.current;
//     if (!card) return;
//     card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
//   };

//   return (
//     <div className="about-section">
//       {/* Hero Section */}
//       <div
//         className="about-hero"
//         ref={heroRef}
//         onMouseMove={(e) => handleMouseMove(e, heroRef)}
//         onMouseLeave={() => handleMouseLeave(heroRef)}
//       >
//         <img src={shopImg} alt="Mobile Shop" className="profile-img"/>
//         <div className="intro-text">
//           <h1>Welcome to Sky Mobile Repair Shop</h1>
//           <p>
//             We provide fast, reliable, and affordable repair services for mobiles, tablets, and laptops. 
//             Our experienced technicians ensure your devices are handled with care.
//           </p>
//         </div>
//       </div>

//       {/* Services Section */}
//       <div className="skills-section">
//         <h2>Our Services</h2>
//         <div className="skills-container">
//           {services.map((service, index) => {
//             const ref = cardRefs.current[index] || React.createRef();
//             cardRefs.current[index] = ref;

//             return (
//               <div
//                 className="skill-card"
//                 key={index}
//                 ref={ref}
//                 onMouseMove={(e) => handleMouseMove(e, ref)}
//                 onMouseLeave={() => handleMouseLeave(ref)}
//               >
//                 <h3>{service.name}</h3>
//                 <p>{service.level}</p>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Timeline Section */}
//       <div className="timeline-section">
//         <h2>Our Journey</h2>
//         <div className="timeline">
//           {milestones.map((milestone, index) => {
//             const ref = cardRefs.current[index + services.length] || React.createRef();
//             cardRefs.current[index + services.length] = ref;

//             return (
//               <div
//                 className="timeline-item"
//                 key={index}
//                 ref={ref}
//                 onMouseMove={(e) => handleMouseMove(e, ref)}
//                 onMouseLeave={() => handleMouseLeave(ref)}
//               >
//                 <div className="timeline-year">{milestone.year}</div>
//                 <div className="timeline-desc">{milestone.desc}</div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default About;
import React, { useRef } from "react";
import { FaMobileAlt, FaTabletAlt, FaLaptop, FaHeadphones } from "react-icons/fa";
import { GiAchievement } from "react-icons/gi";
import "../style/About.css";
import shopImg from "../asserts/rr.jpg";

const services = [
  { name: "Mobile Repair", level: "Screen replacement, battery replacement, software fixes", icon: <FaMobileAlt /> },
  { name: "Tablet Repair", level: "Screen replacement, charging issues, software updates", icon: <FaTabletAlt /> },
  { name: "Laptop Repair", level: "Hardware fixes, OS installation, performance tuning", icon: <FaLaptop /> },
  { name: "Accessories", level: "Chargers, earphones, cases and more", icon: <FaHeadphones /> },
];

const milestones = [
  { year: "2019", desc: "Started providing mobile repair services in the local area.", icon: <GiAchievement /> },
  { year: "2021", desc: "Expanded to tablets and laptops with professional technicians.", icon: <GiAchievement /> },
  { year: "2023", desc: "Served over 2000+ customers with high-quality repairs.", icon: <GiAchievement /> },
];

const About = () => {
  const cardRefs = useRef([]);
  const heroRef = useRef(null);

  const handleMouseMove = (e, ref) => {
    const card = ref.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  };

  const handleMouseLeave = (ref) => {
    const card = ref.current;
    if (!card) return;
    card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div className="about-section">
      {/* Hero Section */}
      <div
        className="about-hero"
        ref={heroRef}
        onMouseMove={(e) => handleMouseMove(e, heroRef)}
        onMouseLeave={() => handleMouseLeave(heroRef)}
      >
        <img src={shopImg} alt="Mobile Shop" className="profile-img"/>
        <div className="intro-text">
          <h1>Welcome to Sky Mobile Repair Shop</h1>
          <p>
            We provide fast, reliable, and affordable repair services for mobiles, tablets, and laptops. 
            Our experienced technicians ensure your devices are handled with care.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="skills-section">
        <h2>Our Services</h2>
        <div className="skills-container">
          {services.map((service, index) => {
            const ref = cardRefs.current[index] || React.createRef();
            cardRefs.current[index] = ref;

            return (
              <div
                className="skill-card"
                key={index}
                ref={ref}
                onMouseMove={(e) => handleMouseMove(e, ref)}
                onMouseLeave={() => handleMouseLeave(ref)}
              >
                <div className="icon">{service.icon}</div>
                <h3>{service.name}</h3>
                <p>{service.level}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="timeline-section">
        <h2>Our Journey</h2>
        <div className="timeline">
          {milestones.map((milestone, index) => {
            const ref = cardRefs.current[index + services.length] || React.createRef();
            cardRefs.current[index + services.length] = ref;

            return (
              <div
                className="timeline-item"
                key={index}
                ref={ref}
                onMouseMove={(e) => handleMouseMove(e, ref)}
                onMouseLeave={() => handleMouseLeave(ref)}
              >
                <div className="timeline-icon">{milestone.icon}</div>
                <div className="timeline-year">{milestone.year}</div>
                <div className="timeline-desc">{milestone.desc}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default About;


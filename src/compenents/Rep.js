// // components/Repair.js
// import React from "react";
// import "./Rep.css";

// function Repair() {
//   const services = [
//     {
//       title: "Phone Repair",
//       desc: "Screen replacement, battery issues, charging problems & more.",
//       icon: "📱",
//     },
//     {
//       title: "Laptop Repair",
//       desc: "Hardware upgrades, OS fixes, keyboard replacement & diagnostics.",
//       icon: "💻",
//     },
//     {
//       title: "Tablet Repair",
//       desc: "Cracked screens, slow performance, battery replacement & more.",
//       icon: "📟",
//     },
//     {
//       title: "Game Console Repair",
//       desc: "PS5, Xbox, Nintendo switch overheating & power issues.",
//       icon: "🎮",
//     },
//   ];

//   return (
//     <section id="repair" className="repair-section">
//       <h2 className="section-title">Our Repair Services</h2>
//       <p className="section-subtitle">
//         Fast, professional and affordable repairs for all your devices.
//       </p>

//       <div className="repair-grid">
//         {services.map((service, index) => (
//           <div className="repair-card" key={index}>
//             <div className="icon">{service.icon}</div>
//             <h3>{service.title}</h3>
//             <p>{service.desc}</p>
//             <button className="learn-btn">Learn More</button>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

// export default Repair;

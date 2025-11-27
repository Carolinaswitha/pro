// import React from "react";

// function MobileRepair() {
//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: "20px",
//         background: "linear-gradient(135deg, #d5e8ff, #f8faff, #ffffff)",
//       }}
//     >
//       <div
//         style={{
//           width: "380px",
//           padding: "25px",
//           borderRadius: "20px",
//           background: "rgba(255, 255, 255, 0.3)",
//           backdropFilter: "blur(12px)",
//           boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
//           position: "relative",
//           animation: "fadeIn 1.2s ease, floatUp 4s ease-in-out infinite",
//         }}
//         className="repairCard"
//       >
//         {/* Glow Border */}
//         <div
//           style={{
//             position: "absolute",
//             top: "-3px",
//             left: "-3px",
//             right: "-3px",
//             bottom: "-3px",
//             borderRadius: "20px",
//             background:
//               "linear-gradient(45deg, #00c6ff, #0072ff, #7f00ff, #e100ff)",
//             zIndex: "-1",
//             filter: "blur(5px)",
//             animation: "glow 3s ease infinite",
//           }}
//         ></div>

//         {/* Image */}
//         <img
//           src="https://via.placeholder.com/330x220?text=Mobile+Repair"
//           alt="Mobile Repair"
//           style={{
//             width: "100%",
//             borderRadius: "12px",
//             transition: "transform 0.5s ease",
//             marginBottom: "18px",
//           }}
//           className="repairImg"
//         />

//         {/* Text */}
//         <h2 style={{ marginBottom: "10px", color: "#003c80" }}>
//           Professional Mobile Repair
//         </h2>

//         <p
//           style={{
//             fontSize: "17px",
//             color: "#333",
//             lineHeight: "1.6",
//             fontWeight: "500",
//           }}
//         >
//           Fast and reliable mobile repair services for all smartphone brands.
//           Whether it's screen damage, battery issues, software errors, or full
//           hardware repair — we fix your device with expert care and precision.
//         </p>
//       </div>

//       {/* Animation Styles */}
//       <style>
//         {`
//           @keyframes fadeIn {
//             0% { opacity: 0; transform: translateY(40px); }
//             100% { opacity: 1; transform: translateY(0); }
//           }

//           @keyframes glow {
//             0% { opacity: 0.4; }
//             50% { opacity: 1; }
//             100% { opacity: 0.4; }
//           }

//           @keyframes floatUp {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-10px); }
//           }

//           .repairCard:hover .repairImg {
//             transform: scale(1.07);
//           }

//           .repairCard:hover {
//             transform: scale(1.03);
//             box-shadow: 0 12px 40px rgba(0,0,0,0.3);
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default MobileRepair;




// import React from "react";

// function MobileRepair() {
//   const data = [
//     {
//       title: "Screen Replacement",
//       desc: "Broken or cracked screen? We provide fast, safe, and high-quality screen replacement for all mobile models.",
//       img: "https://via.placeholder.com/330x220?text=Screen+Repair",
//     },
//     {
//       title: "Battery Replacement",
//       desc: "Battery draining fast? We replace old batteries with premium long-lasting ones to restore battery life.",
//       img: "https://via.placeholder.com/330x220?text=Battery+Repair",
//     },
//     {
//       title: "Software & Hardware Fix",
//       desc: "Mobile restarting, freezing, or not working? We fix software issues & repair internal hardware damage.",
//       img: "https://via.placeholder.com/330x220?text=Hardware+Fix",
//     },
//   ];

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: "20px",
//         background: "linear-gradient(135deg, #d5e8ff, #f8faff, #ffffff)",
//         flexWrap: "wrap",
//         gap: "25px",
//       }}
//     >
//       {data.map((item, index) => (
//         <div
//           key={index}
//           style={{
//             width: "380px",
//             padding: "25px",
//             borderRadius: "20px",
//             background: "rgba(255, 255, 255, 0.3)",
//             backdropFilter: "blur(12px)",
//             boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
//             position: "relative",
//             animation: "fadeIn 1.2s ease, floatUp 4s ease-in-out infinite",
//           }}
//           className="repairCard"
//         >
//           {/* Glow Border */}
//           <div
//             style={{
//               position: "absolute",
//               top: "-3px",
//               left: "-3px",
//               right: "-3px",
//               bottom: "-3px",
//               borderRadius: "20px",
//               background:
//                 "linear-gradient(45deg, #00c6ff, #0072ff, #7f00ff, #e100ff)",
//               zIndex: "-1",
//               filter: "blur(5px)",
//               animation: "glow 3s ease infinite",
//             }}
//           ></div>

//           {/* Image */}
//           <img
//             src={item.img}
//             alt={item.title}
//             style={{
//               width: "100%",
//               borderRadius: "12px",
//               transition: "transform 0.5s ease",
//               marginBottom: "18px",
//             }}
//             className="repairImg"
//           />

//           {/* Title */}
//           <h2 style={{ marginBottom: "10px", color: "#003c80" }}>
//             {item.title}
//           </h2>

//           {/* Text */}
//           <p
//             style={{
//               fontSize: "17px",
//               color: "#333",
//               lineHeight: "1.6",
//               fontWeight: "500",
//             }}
//           >
//             {item.desc}
//           </p>
//         </div>
//       ))}

//       {/* Animation Styles */}
//       <style>
//         {`
//           @keyframes fadeIn {
//             0% { opacity: 0; transform: translateY(40px); }
//             100% { opacity: 1; transform: translateY(0); }
//           }

//           @keyframes glow {
//             0% { opacity: 0.4; }
//             50% { opacity: 1; }
//             100% { opacity: 0.4; }
//           }

//           @keyframes floatUp {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-10px); }
//           }

//           .repairCard:hover .repairImg {
//             transform: scale(1.07);
//           }

//           .repairCard:hover {
//             transform: scale(1.03);
//             box-shadow: 0 12px 40px rgba(0,0,0,0.3);
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default MobileRepair;


// import React, { useEffect, useRef } from "react";

// function MobileRepair() {
//   const cardsRef = useRef([]);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("slideIn");
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     cardsRef.current.forEach((card) => {
//       if (card) observer.observe(card);
//     });

//     return () => observer.disconnect();
//   }, []);

//   const data = [
//     {
//       title: "Screen Replacement",
//       desc: "High-quality screen replacement for cracked or broken displays.",
//       img: "https://via.placeholder.com/330x220?text=Screen+Repair",
//     },
//     {
//       title: "Battery Replacement",
//       desc: "Replace old batteries with long-lasting premium ones.",
//       img: "https://via.placeholder.com/330x220?text=Battery+Repair",
//     },
//     {
//       title: "Software Fix",
//       desc: "We solve mobile OS errors, freezing, crashing & boot issues.",
//       img: "https://via.placeholder.com/330x220?text=Software+Fix",
//     },
//   ];

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         padding: "40px",
//         display: "flex",
//         flexDirection: "column",
//         gap: "40px",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #d5e8ff, #f8faff, #ffffff)",
//       }}
//     >
//       {data.map((item, index) => (
//         <div
//           key={index}
//           ref={(el) => (cardsRef.current[index] = el)}
//           className="cardHidden"
//           style={{
//             width: "380px",
//             padding: "25px",
//             borderRadius: "20px",
//             background: "rgba(255, 255, 255, 0.3)",
//             backdropFilter: "blur(12px)",
//             boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
//             position: "relative",
//           }}
//         >
//           {/* Glow Border */}
//           <div
//             style={{
//               position: "absolute",
//               top: "-3px",
//               left: "-3px",
//               right: "-3px",
//               bottom: "-3px",
//               borderRadius: "20px",
//               background:
//                 "linear-gradient(45deg, #00c6ff, #0072ff, #7f00ff, #e100ff)",
//               zIndex: "-1",
//               filter: "blur(5px)",
//               animation: "glow 3s ease infinite",
//             }}
//           ></div>

//           {/* Image */}
//           <img
//             src={item.img}
//             style={{
//               width: "100%",
//               borderRadius: "12px",
//               marginBottom: "15px",
//             }}
//             alt={item.title}
//           />

//           {/* Title */}
//           <h2 style={{ color: "#003c80", marginBottom: "10px" }}>
//             {item.title}
//           </h2>

//           {/* Description */}
//           <p
//             style={{
//               fontSize: "17px",
//               color: "#333",
//               lineHeight: "1.6",
//               fontWeight: "500",
//             }}
//           >
//             {item.desc}
//           </p>
//         </div>
//       ))}

//       {/* CSS Animations */}
//       <style>
//         {`
//           /* Hidden Before Scroll */
//           .cardHidden {
//             opacity: 0;
//             transform: translateX(-100px);
//             transition: all 0.8s ease-out;
//           }

//           /* After Scroll */
//           .slideIn {
//             opacity: 1;
//             transform: translateX(0);
//           }

//           @keyframes glow {
//             0% { opacity: 0.5; }
//             50% { opacity: 1; }
//             100% { opacity: 0.5; }
//           }
//         `}
//       </style>
//     </div>
//   );
// }

// export default MobileRepair;



import React from "react";

function MobileRepair() {
  const data = [
    {
      title: "Screen Replacement",
      desc: "Broken or cracked screen? We provide fast, safe, and high-quality screen replacement for all mobile models.",
      img: "https://gadgethero.co.uk/files/2022/08/apple-iphone-12-pro-max-screen-replacement-before-and-after-op35.jpg",
    },
    {
      title: "Battery Replacement",
      desc: "Battery draining fast? We replace old batteries with premium long-lasting ones to restore battery life.",
      img: "https://tse3.mm.bing.net/th/id/OIP.r98RXpnOiD7S6HHPSMl_WQHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      title: "Software & Hardware Fix",
      desc: "Mobile restarting, freezing, or not working? We fix software issues & repair internal hardware damage.",
      img: "https://p0.zoon.ru/d/2/5410191a40c088ca13901bbd_625037ca75e401.15168055.jpg",
    },
    {
      title: "Camera Repair",
      desc: "Blurry or damaged camera? Our technicians restore camera quality and functionality quickly.",
      img: "https://tse1.mm.bing.net/th/id/OIP.7Iz1IVc4rxpFI9ElpDQttwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      title: "Charging Port Repair",
      desc: "Device not charging? We repair charging ports efficiently for all smartphone models.",
      img: "https://tse2.mm.bing.net/th/id/OIP.RFFlMVhBSgZHXYVPeaMISgHaES?w=2000&h=1160&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        background: "linear-gradient(135deg, #3f6da4ff, #191989ff, #cb8181ff)",
        flexWrap: "wrap",
        gap: "25px",
      }}
    >
      {data.map((item, index) => (
        <div
          key={index}
          style={{
            width: "380px",
            padding: "25px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.3)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
            position: "relative",
            animation: "fadeIn 1.2s ease, floatUp 4s ease-in-out infinite",
          }}
          className="repairCard"
        >
          {/* Glow Border */}
          <div
            style={{
              position: "absolute",
              top: "-3px",
              left: "-3px",
              right: "-3px",
              bottom: "-3px",
              borderRadius: "20px",
              background:
                "linear-gradient(45deg, #00c6ff, #0072ff, #7f00ff, #e100ff)",
              zIndex: "-1",
              filter: "blur(5px)",
              animation: "glow 3s ease infinite",
            }}
          ></div>

          {/* Image */}
          <img
            src={item.img}
            alt={item.title}
            style={{
              width: "100%",
              borderRadius: "12px",
              transition: "transform 0.5s ease",
              marginBottom: "18px",
            }}
            className="repairImg"
          />

          {/* Title */}
          <h2 style={{ marginBottom: "10px", color: "#003c80" }}>
            {item.title}
          </h2>

          {/* Text */}
          <p
            style={{
              fontSize: "17px",
              color: "#333",
              lineHeight: "1.6",
              fontWeight: "500",
            }}
          >
            {item.desc}
          </p>
        </div>
      ))}

      {/* Animation Styles */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(40px); }
            100% { opacity: 1; transform: translateY(0); }
          }

          @keyframes glow {
            0% { opacity: 0.4; }
            50% { opacity: 1; }
            100% { opacity: 0.4; }
          }

          @keyframes floatUp {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          .repairCard:hover .repairImg {
            transform: scale(1.07);
          }

          .repairCard:hover {
            transform: scale(1.03);
            box-shadow: 0 12px 40px rgba(0,0,0,0.3);
          }
        `}
      </style>
    </div>
  );
}

export default MobileRepair;

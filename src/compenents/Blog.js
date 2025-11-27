import React, { useRef } from "react";
import "../style/Blog.css";
import blog1 from "../asserts/OIPP.webp"; // replace with your images
import blog2 from "../asserts/mob.jpg";
import blog3 from "../asserts/tab.jpeg";

const blogs = [
  {
    title: "Top 5 Mobile Repair Tips",
    desc: "Learn the essential tips for maintaining and repairing your mobile devices at home.",
    img: blog1,
    date: "Nov 20, 2025",
  },
  {
    title: "Tablet Troubleshooting Guide",
    desc: "A complete guide to troubleshoot common tablet problems efficiently.",
    img: blog2,
    date: "Oct 15, 2025",
  },
  {
    title: "Laptop Optimization Techniques",
    desc: "Boost your laptop’s performance with these advanced optimization techniques.",
    img: blog3,
    date: "Sep 10, 2025",
  },
];

const Blog = () => {
  const cardRefs = useRef([]);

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
    <div className="blog-section">
      <h1 className="blog-title">Our Blog</h1>
      <div className="blog-container">
        {blogs.map((blog, index) => {
          const ref = cardRefs.current[index] || React.createRef();
          cardRefs.current[index] = ref;

          return (
            <div
              key={index}
              className="blog-card"
              ref={ref}
              onMouseMove={(e) => handleMouseMove(e, ref)}
              onMouseLeave={() => handleMouseLeave(ref)}
            >
              <div className="blog-img">
                <img src={blog.img} alt={blog.title} />
              </div>
              <div className="blog-content">
                <h2>{blog.title}</h2>
                <p>{blog.desc}</p>
                <span className="blog-date">{blog.date}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Blog;

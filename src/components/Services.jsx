import React from "react";
import {
  FaBook,
  FaChalkboardTeacher,
  FaGraduationCap,
  FaPuzzlePiece,
} from "react-icons/fa";
// import "./services.scss";

const servicesData = [
  {
    id: 1,
    title: "Exciting Workbooks",
    description:
      "Our workbooks are designed to keep children engaged and interested in learning.",
    icon: <FaBook />,
    color: "#ff9c07",
  },
  {
    id: 2,
    title: "Creative Coloring Books",
    description:
      "Our coloring books help children develop their creativity and fine motor skills.",
    icon: <FaPuzzlePiece />,
    color: "#233e3b",
  },
  {
    id: 3,
    title: "Experienced Teachers",
    description:
      "Our team of experienced teachers provides personalized guidance to help children succeed.",
    icon: <FaChalkboardTeacher />,
    color: "#ffffff",
  },
  {
    id: 4,
    title: "Growth-Focused Programs",
    description:
      "Our growth-focused programs are designed to help children develop emotionally and intellectually.",
    icon: <FaGraduationCap />,
    color: "#639b09",
  },
  
];

const Services = () => {
  return (
    <section className="services">
      <div className="services-container">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className="service-card"
            style={{ backgroundColor: service.color }}
          >
            <div className="service-icon">{service.icon}</div>
            <h2 className="service-title">{service.title}</h2>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;

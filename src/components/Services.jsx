import React from "react";

const services = [
  {
    title: "Dermatology",
    description:
      "From diagnosing and treating skin conditions, we prioritize your skin health and well-being.",
    icon: "↗",
  },
  {
    title: "Psychology",
    description:
      "Professional and empathetic psychological services to support your mental well-being.",
    icon: "↗",
  },
  {
    title: "Psychiatry",
    description:
      "From psychiatric assessments to therapy and medication management, our goal is to empower you.",
    icon: "↗",
  },
  {
    title: "Gynecology",
    description:
      "Personalized, confidential, and evidence-based medical services for every stage of life.",
    icon: "↗",
  },
];

export default function Services() {
  return (
    <section className="services page-wrap" id="how-it-works" aria-label="Our specialties">
      {services.map((service, index) => (
        <a
          className={`service-card${index === 0 ? " service-card-featured" : ""}`}
          href="#doctors"
          key={service.title}
        >
          <span className="service-copy">
            <h2>{service.title}</h2>
            <p>{service.description}</p>
          </span>
          <span className="service-arrow" aria-hidden="true">{service.icon}</span>
        </a>
      ))}
    </section>
  );
}

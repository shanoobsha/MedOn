import React from "react";
import doctor3 from "../assets/images/doctor_3.jpg";
import doctor4 from "../assets/images/doctor_4.jpg";
import doctor5 from "../assets/images/doctor_5.jpg";

const doctors = [
  {
    name: "Charlotte Brown",
    specialty: "Psychologist",
    description: "Help with anxiety, eating disorders, panic attacks, and more.",
    image: doctor3,
    alt: "Doctor smiling in a bright clinic",
  },
  {
    name: "Scott Peterson",
    specialty: "Dermatologist",
    description: "Experienced in diagnosing and treating a wide range of skin conditions.",
    image: doctor4,
    alt: "Doctor in a white coat",
  },
  {
    name: "Judith Perry",
    specialty: "Gynecologist",
    description: "Compassionate care dedicated to women's health and well-being.",
    image: doctor5,
    alt: "Doctor ready for a patient consultation",
  },
];

export default function Doctors({ onBook }) {
  return (
    <section className="doctors page-wrap" id="doctors">
      <h2>Our Doctors</h2>
      <div className="doctor-grid">
        {doctors.map((doctor) => (
          <article className="doctor-card" key={doctor.name}>
            <img src={doctor.image} alt={doctor.alt} loading="lazy" />
            <span className="doctor-specialty">{doctor.specialty}</span>
            <h3>{doctor.name}</h3>
            <p>{doctor.description}</p>
            <button className="button button-outline" type="button" onClick={onBook}>
              Consult doctor
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

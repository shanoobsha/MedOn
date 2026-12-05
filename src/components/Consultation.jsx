import React from "react";
import doctor2 from "../assets/images/doctor_2.jpg";

export default function Consultation({ onBook }) {
  return (
    <section className="consultation page-wrap" id="consultation">
      <div className="consultation-image-wrap">
        <img
          src={doctor2}
          alt="Experienced doctor in a consultation room"
          loading="lazy"
        />
      </div>
      <div className="consultation-copy">
        <span className="eyebrow">Personal care, wherever you are</span>
        <h2>Consultation with our professional doctors</h2>
        <p>
          Our doctors bring years of experience and specialized knowledge to
          the table, ensuring you receive the highest quality of care.
        </p>
        <p>We understand that every individual is unique.</p>
        <p>
          Our consultations are tailored to your specific needs, taking into
          account your medical history, lifestyle, and preferences.
        </p>
        <button className="button button-primary" type="button" onClick={onBook}>Book a meeting</button>
      </div>
    </section>
  );
}

import React from "react";
import doctor1 from "../assets/images/doctor_1.jpg";

export default function Hero({ onBook }) {
  return (
    <section className="hero page-wrap" id="home">
      <div className="hero-copy">
        <span className="eyebrow">We take care of your health</span>
        <h1>Consult your doctor from home</h1>
        <p>
          Choose the best online therapy services, begin your free assessment
          and speak to a licensed therapist. Help is at your fingertips.
        </p>
        <div className="hero-actions">
          <button className="button button-primary" type="button" onClick={onBook}>Book a meeting</button>
          <a className="text-link" href="#how-it-works">
            How it works <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="experience">
          <strong>12<span>+</span></strong>
          <span>Years helping patients online</span>
        </div>
      </div>
      <div className="hero-image-wrap">
        <img
          className="hero-image"
          src={doctor1}
          alt="Two doctors ready to help their patients"
        />
        <div className="image-note">
          <span className="note-icon" aria-hidden="true">✓</span>
          <span><strong>Care you can trust</strong><small>Licensed specialists</small></span>
        </div>
      </div>
    </section>
  );
}

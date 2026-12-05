import React from "react";

export default function CallToAction({ onBook }) {
  return (
    <section className="closing-cta" id="booking">
      <div className="closing-cta-inner">
        <span className="eyebrow">A healthier you starts here</span>
        <h2>Consult your health with a professional</h2>
        <button className="button button-primary" type="button" onClick={onBook}>
          Book a meeting
        </button>
      </div>
    </section>
  );
}

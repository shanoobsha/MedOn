import React, { useState } from "react";

const testimonials = [
  {
    quote:
      "The live consultation with my doctor was a good experience. It was as if I was there in person, but from the comfort of my own home.",
    name: "Wendy B.",
    initials: "WB",
  },
  {
    quote:
      "I found the right specialist quickly, and the care I received made me feel listened to and supported.",
    name: "Daniel R.",
    initials: "DR",
  },
  {
    quote:
      "Booking was simple, and speaking with a doctor from home made getting help feel much easier.",
    name: "Mia L.",
    initials: "ML",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];

  const changeTestimonial = (direction) => {
    setActiveIndex((current) =>
      (current + direction + testimonials.length) % testimonials.length,
    );
  };

  return (
    <section className="testimonial-section" id="reviews">
      <div className="testimonial-inner page-wrap">
        <div className="testimonial-intro">
          <span className="eyebrow">Experiences</span>
          <h2>What our patients say about us</h2>
          <p>Our dedicated team is committed to providing personalized care.</p>
        </div>
        <div className="testimonial-content" aria-live="polite">
          <blockquote>“{testimonial.quote}”</blockquote>
          <div className="reviewer">
            <span className="reviewer-avatar" aria-hidden="true">{testimonial.initials}</span>
            <span className="reviewer-name">{testimonial.name}</span>
            <span className="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
          </div>
          <div className="testimonial-controls">
            <button
              className="round-control"
              type="button"
              onClick={() => changeTestimonial(-1)}
              aria-label="Previous testimonial"
            >
              ←
            </button>
            <button
              className="round-control"
              type="button"
              onClick={() => changeTestimonial(1)}
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

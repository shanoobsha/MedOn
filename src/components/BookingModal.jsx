import React, { useState } from "react";

export default function BookingModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const closeModal = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div
      className="booking-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeModal();
      }}
    >
      <div
        className="booking-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        tabIndex={-1}
      >
        <button
          className="booking-close"
          type="button"
          onClick={closeModal}
          aria-label="Close booking dialog"
        >
          ×
        </button>
        <span className="eyebrow">Online consultations</span>
        <h2 id="booking-title">Book a meeting</h2>
        {submitted ? (
          <p className="booking-notice" role="status">
            Thanks for your interest. This demo form isn’t connected to a booking
            service yet, so your request hasn’t been sent.
          </p>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              Preferred date
              <input name="date" type="date" />
            </label>
            <button className="button button-primary" type="submit">
              Request a meeting
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useRef, useState } from "react";

export default function BookingModal({ open, onClose }) {
  const dialogRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      className="booking-dialog"
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      aria-labelledby="booking-title"
    >
      <button
        className="booking-close"
        type="button"
        onClick={onClose}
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
    </dialog>
  );
}

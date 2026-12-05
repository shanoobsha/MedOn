import React, { useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Consultation from "./components/Consultation.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Doctors from "./components/Doctors.jsx";
import CallToAction from "./components/CallToAction.jsx";
import BookingModal from "./components/BookingModal.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      <Header onBook={() => setIsBookingOpen(true)} />
      <main>
        <Hero onBook={() => setIsBookingOpen(true)} />
        <Services />
        <Consultation onBook={() => setIsBookingOpen(true)} />
        <Testimonials />
        <Doctors onBook={() => setIsBookingOpen(true)} />
        <CallToAction onBook={() => setIsBookingOpen(true)} />
      </main>
      <BookingModal
        open={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
      <Footer />
    </>
  );
}

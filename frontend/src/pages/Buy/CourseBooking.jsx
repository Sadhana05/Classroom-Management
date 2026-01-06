import React, { useState } from "react";
import "./coursebooking.css";

const CourseBooking = () => {
  const [isBooking, setIsBooking] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBooking = () => {
    setIsBooking(true);
  };

  const handlePayment = (e) => {
    e.preventDefault();
    alert("Payment Successful! Course booked.");
    setIsBooking(false);
  };

  return (
    <div className="course-container">
      <h2>Full Stack Web Development Course</h2>
      <p>Master front-end and back-end development in this comprehensive course.</p>
      <p><strong>Price:</strong> $299</p>

      {!isBooking ? (
        <button className="book-btn" onClick={handleBooking}>Book Now</button>
      ) : (
        <form className="payment-form" onSubmit={handlePayment}>
          <h3>Enter Payment Details</h3>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleInputChange} required />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} required />
          <input type="text" name="cardNumber" placeholder="Card Number" value={formData.cardNumber} onChange={handleInputChange} required />
          <input type="text" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleInputChange} required />
          <input type="text" name="cvv" placeholder="CVV" value={formData.cvv} onChange={handleInputChange} required />
          <button type="submit" className="pay-btn">Pay $299</button>
        </form>
      )}
    </div>
  );
};

export default CourseBooking;

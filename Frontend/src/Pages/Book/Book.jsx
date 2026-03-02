import { useState } from "react";
import "./Book.css";
import DatePicker from "react-multi-date-picker";

function Book({ listing }) {
  const [open, setOpen] = useState(false);
  const [guests, setGuests] = useState(1);

  return (
    <div className="book-container">
      <button onClick={() => setOpen(true)} className="reserve-btn">
        Book Now
      </button>

      <div
        className={`overlay ${open ? "active" : ""}`}
        onClick={() => setOpen(false)}
      ></div>

      <div className={`dropdown ${open ? "active" : ""}`}>
        <div className="dropdown-header">
          <h2>Booking Info</h2>
          <button className="back-btn" onClick={() => setOpen(false)}>
            Back
          </button>
        </div>

        <div className="listing-info">
          <img src={listing.image.url} alt={listing.title} />
          <div>
            <h3>{listing.title}</h3>
            <p>₹{listing.price} per night</p>
          </div>
        </div>

        <div className="section">
          <p>
            <b>Guests</b>
          </p>
          <div className="guest-controls">
            <button onClick={() => guests > 1 && setGuests(guests - 1)}>
              -
            </button>
            <span>{guests}</span>
            <button onClick={() => setGuests(guests + 1)}>+</button>
          </div>
        </div>

        <div className="section">
          <p>
            <b>Total Price</b>
          </p>
          <p>₹{listing.price * guests} including taxes</p>
        </div>

        <div className="section">
          <p>Free cancellation before 5 days</p>
        </div>

        <button className="reserve-btn">Reserve</button>
      </div>
    </div>
  );
}

export default Book;

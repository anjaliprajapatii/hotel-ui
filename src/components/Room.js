import React, { useState } from "react";

const logos = [
  {
    name: "hardrock",
    src: "brand.png",
    alt: "Hardrock Logo"
  },
  {
    name: "hyatt",
    src: "brand1.png",
    alt: "Hyatt Logo"
  },
  {
    name: "parkinn",
    src: "brand2.png",
    alt: "Park Inn Logo"
  },
  {
    name: "crowneplaza",
    src: "brand3.png",
    alt: "Crowne Plaza Logo"
  },
  {
    name: "hilton",
    src: "brand4.png",
    alt: "Hilton Logo"
  },
];

const hotels = [
  {
    id: 1,
    stars: 5,
    img: "beach1.jpg",
    title: "Swimming pool and beach of luxury...",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
    price: 250,
  },
  {
    id: 2,
    stars: 5,
    img: "buildlingImage.jpg",
    title: "InterContinental Fujairah Resort Club...",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
    price: 250,
  },
  {
    id: 3,
    stars: 5,
    img: "buidlingImage2.jpg",
    title: "Burj Al Arab - Jumeirah Street - Dubai...",
    description: "Lorem ipsum is simply dummy text of the printing and typesetting industry.",
    price: 250,
  },
];

const starOptions = [1, 2, 3, 4, 5];

const Room = () => {
  const [selectedStars, setSelectedStars] = useState(5);

  const filteredHotels = hotels.filter(hotel => hotel.stars === selectedStars);

  return (
    <div className="container">
      {/* Logos Section */}
      <div className="logos-container">
        {logos.map(logo => (
          <img key={logo.name} src={logo.src} alt={logo.alt} className="logo-img" />
        ))}
      </div>

      {/* Testimonial Section */}
      <div className="testimonial-section">
        <div className="testimonial-image">
          <img
            src="resortRomm1.jpg"
            alt="Woman relaxing with towel"
          />
        </div>
        <div className="testimonial-text">
          <div className="reviewer-info">
            <img src="https://randomuser.me/api/portraits/women/68.jpg" alt="Reviewer" />
            <span>Renuin Name</span>
          </div>
          <p>
            "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem
            ipsum has been the industry's standard dummy text ever since the "
          </p>
          <hr />
        </div>
      </div>

      {/* Best Quality Hotels Section */}
      <div className="hotels-header">
        <div className="header-text">
          <h2>Best Quality Hotels</h2>
          <p>Lorem ipsum is simply dummy text of the printing and typesetting industry.</p>
        </div>
        <a href="#!" className="view-all">View All</a>
      </div>

      {/* Star Filter Buttons */}
      <div className="star-filters">
        {starOptions.map(star => (
          <button
            key={star}
            className={`star-btn ${selectedStars === star ? "active" : ""}`}
            onClick={() => setSelectedStars(star)}
          >
            {star} Star
          </button>
        ))}
      </div>

      {/* Hotels Cards */}
      <div className="hotels-grid">
        {filteredHotels.map(hotel => (
          <div key={hotel.id} className="hotel-card">
            <img src={hotel.img} alt={hotel.title} className="hotel-img" />
            <div className="hotel-content">
              <h3 className="hotel-title">{hotel.title}</h3>
              <p className="hotel-description">{hotel.description}</p>
              <div className="hotel-footer">
                <span className="hotel-price">${hotel.price}/night</span>
                <button className="book-btn">Book</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Room;
import React from 'react';

function Resort() {
  return (
    <section className="resort-section">
      <div className="resort-images">
        <div className="image-large">
          <img
            src="rresort1.jpg"
            alt="Pool view"
          />
        </div>
        {/* <div className="image-small">
          <img
            src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=600&q=80"
            alt="Resort house"
          />
        </div> */}
      </div>

      <div className="resort-content">
        <h2>Finest Luxury Hotels <br /> & Resort</h2>
        <p className="resort-description">
          Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since.
        </p>

        <div className="resort-stats">
          <div className="stat">
            <span className="stat-number">120K+</span>
            <span className="stat-label">Website Views</span>
          </div>
          <div className="stat">
            <span className="stat-number">110K+</span>
            <span className="stat-label">Happy Clients</span>
          </div>
          <div className="stat">
            <span className="stat-number">20K+</span>
            <span className="stat-label">Active Hotels</span>
          </div>
          <div className="stat">
            <span className="stat-number">8+</span>
            <span className="stat-label">Company Years</span>
          </div>
        </div>

        <button className="explore-button">Explore More</button>
      </div>
    </section>
  );
}

export default Resort;

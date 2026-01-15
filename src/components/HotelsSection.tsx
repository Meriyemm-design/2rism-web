import React from 'react';

import img1 from '../Assets/images/hotel1.webp';
import img2 from '../Assets/images/hotel2.webp';
import img3 from '../Assets/images/hotel3.webp';
import img4 from '../Assets/images/hotel4.webp';

const hotels = [
  {
    imgSrc: img1,
    title: 'Monastero Santa Rosa Hotel',
    tagline: 'The City of Light',
    rating: 5,
  },
  {
    imgSrc: img2,
    title: 'Grand Hotel Tremezzo',
    tagline: 'The Big Apple',
    rating: 4,
  },
  {
    imgSrc: img3,
    title: 'The Oberoi Udaivilas, Udaipur',
    tagline: 'Land of Rising Sun',
    rating: 5,
  },
  {
    imgSrc: img4,
    title: 'AKA Beverly Hills',
    tagline: 'Harbor City',
    rating: 3,
  },
];

const FeatureSection = () => {
  return (
    <div className="hotel-section main-padding ">
      <div className="container">
        <div className="row">
          <div className="col-8">
            <h2 className="section-title main-headings-title">Hotels & Restaurants</h2>
          </div>
          <div className="col-4">
            <div className="ar-row">
              <a href="#" className="view-all-link">View all <span className="arrow">→</span></a>
            </div>
          </div>
        </div>
        <div className="row hotel-row">
          {hotels.map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-6 ">
              <div className="overflow-hidden ">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  className="featured-image card-img-top mb-3"
                // style={{ objectFit: 'cover' }}
                />
                <h5 className="hotel-title mb-1">{item.title}</h5>
                <div className="hotel_desc">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="hotel_description">
                      <span className="d-flex featured-location text-muted gap-1">
                        <i className="ri-map-pin-2-line"></i>
                        {item.tagline}
                      </span>
                      <div className="featured-rating text-warning">
                        <span style={{ fontSize: '1.2rem' }}>
                          {"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureSection;

import React from 'react';

import img1 from '../Assets/images/hikking.webp';
import img2 from '../Assets/images/climibing.webp';
import img3 from '../Assets/images/sailing.webp';
import img4 from '../Assets/images/skiing.webp';

const hotels = [
  {
    imgSrc: img1,
    title: 'Hiking',
    // tagline: 'The City of Light',
    rating: 5,
  },
  {
    imgSrc: img2,
    title: 'Climibing',
    // tagline: 'The Big Apple',
    rating: 4,
  },
  {
    imgSrc: img3,
    title: 'Sailing',
    // tagline: 'Land of Rising Sun',
    rating: 5,
  },
  {
    imgSrc: img4,
    title: 'Skiing',
    // tagline: 'Harbor City',
    rating: 3,
  },
];

const ActivitySection = () => {
  return (
    <div className="actitvity-section main-padding">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="section-title main-headings-title">Activities</h2>
          <a href="#" className="view-all-link">View all <span className="arrow">→</span></a>
        </div>
        <div className="activity-card-row row ">
          {hotels.map((item, index) => (
            <div key={index} className="col-lg-3 col-md-6 col-sm-6 ">
              <div className="activity-card ">
                <img
                  src={item.imgSrc}
                  alt={item.title}
                  className="featured-image  mb-3"
                  style={{ objectFit: 'cover' }}
                />
                <h5 className="hotel-name destination-card-title mb-1">{item.title}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ActivitySection;

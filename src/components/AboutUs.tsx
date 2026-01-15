import React from 'react'
import Img from '../Assets/images/about-us.webp'

const AboutUs: React.FC = () => {
    return (
      <div className="about-section main-padding">
        <div className="container-custom">
          <div className="about-wrapper">
            <div className="about-text">
              <h2 className="about-heading main-headings-title">About Us</h2>
              <p className="about-description">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse a sapien justo.
                Nulla facilisis tristique imperdiet. Nullam a placerat odio. Sed in ex augue. Aliquam
                porta consectetur lorem sit amet ultrices. Class aptent taciti sociosqu ad litora
                torquent per conubia nostra, per inceptos himenaeos.
              </p>
              <a href="#" className="view-all-link">Read More  <span className="arrow">→</span></a>
            </div>
            <div className="about-image">
              <img
                src={Img}
                alt="Team working"
                className="about-img"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

export default AboutUs
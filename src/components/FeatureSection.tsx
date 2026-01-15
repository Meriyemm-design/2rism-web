import React from 'react'

import img1 from '../Assets/images/BigSur.webp'
import img2 from '../Assets/images/Prescott.webp'
import img3 from '../Assets/images/Tucson.webp'
import img4 from '../Assets/images/St-Joseph.webp'
import img5 from '../Assets/images/Fort-Mayers.webp'
import img6 from '../Assets/images/Madrid.webp'

const FeatureSection = () => {
    const destinations = [
        { imgSrc: img1, title: "BigSur", tagline: "The City of Light" },
        { imgSrc: img2, title: "Prescott", tagline: "The Big Apple" },
        { imgSrc: img3, title: "Tucson", tagline: "Land of the Rising Sun" },
        { imgSrc: img4, title: "St-Joseph", tagline: "Harbor City" },
        { imgSrc: img5, title: "Fort-Mayers", tagline: "The Eternal City" },
        { imgSrc: img6, title: "Madrid", tagline: "City of Gold" },
    ]

    return (
        <div className="featured-section main-padding">
            <div className="container">
                <div className="d-flex ">
                    <h2 className="section-title main-headings-title">Popular Destinations</h2>
                      {/* <a href="#" className="view-all-link">View all <span className="arrow">→</span></a> */}
                    </div> 
                <div className="row padded-row">
                    {destinations.map((item, index) => (
                        <div key={index} className="col-lg-2 col-md-4 col-sm-4 px-2">
                            <div className="destntion-card destination-card">
                                <img
                                    src={item.imgSrc}
                                    alt={item.title}
                                    className=" destination-img"
                                />
                                <div className="card-body destination-body">
                                    <h5 className="destination-card-title">{item.title}</h5>
                                    <p className="card-text text-muted destination-tagline">{item.tagline}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        
    )
}

export default FeatureSection

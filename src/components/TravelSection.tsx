import React from 'react';
import img1 from '../Assets/images/broklyn-brdge.webp';
import img2 from '../Assets/images/ice-cream.webp';

const TravelSection = () => {
    return (
        <>
            <section className="travel-tips-section main-padding">
                <div className="container">
                    {/*  Title */}
                    <div className="d-flex justify-content-between align-items-center">
                        <h2 className="section-heading main-headings-title">Travel Tips and Advices </h2>
                        <a href="#" className="view-all-link">
                            View all <span className="ms-1">→</span>
                        </a>
                    </div>

                    {/* Cards Row */}
                    <div className="row g-5">
                        {/* Card 1 */}
                        <div className="col-md-6">
                            <div className="travel-card">
                                <div className="flex-shrink-0">
                                    <img
                                        src={img2}
                                        alt="Bridge View"
                                        className="card-img-top"
                                        
                                    />
                                </div>
                                <div className="d-flex flex-column justify-content-between flex-grow-1">
                                    <div className="card-body">
                                        <h5 className="card-title">East Village Ice Cream Crawl</h5>
                                        <p className="card-text text-light-emphasis">
                                            We will stop at five different world-class ice cream shops on this 1.5 mile 1.5 hour tour. At each ice cream store we'll explore the story behind the business and see what makes the ice cream unique as you savor every…
                                        </p>
                                    </div>
                                    <div className="post-info text-muted" >
                                        <div className="d-flex gap-4 align-items-center">
                                            <div className="post-today d-flex gap-1">
                                                <i className="ri-calendar-2-line"> </i>
                                                <p> Today </p>
                                            </div>
                                            <div className="post-name d-flex gap-1">
                                                <i className="ri-user-line"> </i>
                                                <p>  Maria Philips </p>
                                            </div>
                                            <div className="post-date d-flex gap-1">
                                                <i className="ri-chat-3-line"> </i>
                                                <p> 2 </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-md-6">
                            <div className="travel-card">
                                <div className="flex-shrink-0">
                                    <img
                                        src={img1}
                                        alt="Ice Cream"
                                        className="card-img-top rounded-4"
                                        
                                    />
                                </div>
                                <div className="d-flex flex-column justify-content-between flex-grow-1">
                                    <div className="card-body px-0">
                                        <h5 className="card-title">Brooklyn Bridge cinematic photo walk</h5>
                                        <p className="card-text text-light-emphasis">
                                            This experience takes place at the Brooklyn Bridge Park and Brooklyn Bridge, but I’m always open to capture clients at different locations upon request for an additional charge.
                                        </p>
                                    </div>
                                    <div className="post-info text-muted" >
                                        <div className="d-flex gap-4 align-items-center">
                                            <div className="post-today d-flex gap-1">
                                                <i className="ri-calendar-2-line"> </i>
                                                <p> Today </p>
                                            </div>
                                            <div className="post-name d-flex gap-1">
                                                <i className="ri-user-line"> </i>
                                                <p>James Calzoni </p>
                                            </div>
                                            <div className="post-date d-flex gap-1">
                                                <i className="ri-chat-3-line"> </i>
                                                <p> 2 </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default TravelSection;

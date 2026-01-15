import React from 'react';
import img1 from '../Assets/images/broklyn-brdge.webp';
import img2 from '../Assets/images/ice-cream.webp';

const TravelSection = () => {
    return (
        <>
            <footer className="site-footer">
                <div className="footer-content">
{/* 
                    <!-- Column 1 --> */}
                    <div className="footer-column">
                        <h5>YourLogo</h5>
                        <p>Explore our platform for travel tips, hotel listings, and more to enhance your journey.</p>
                        <div className="footer-socials">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                            <a href="#"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>

                    {/* <!-- Column 2 --> */}
                    <div className="footer-column">
                        <h6>About</h6>
                        <ul>
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Team</a></li>
                            <li><a href="#">Careers</a></li>
                            <li><a href="#">Blog</a></li>
                        </ul>
                    </div>
{/* 
                    <!-- Column 3 --> */}
                    <div className="footer-column">
                        <h6>Explore</h6>
                        <ul>
                            <li><a href="#">Hotels</a></li>
                            <li><a href="#">Restaurants</a></li>
                            <li><a href="#">Activities</a></li>
                            <li><a href="#">Destinations</a></li>
                        </ul>
                    </div>

                    {/* <!-- Column 4 --> */}
                    <div className="footer-column">
                        <h6>Support</h6>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>
{/* 
                    <!-- Column 5 --> */}
                    <div className="footer-column">
                        <h6>Subscribe</h6>
                        <div className="footer-subscribe">
                            <i className="fas fa-envelope"></i>
                            <input type="email" placeholder="user@example.com" readOnly />
                            <button><i className="fas fa-arrow-right"></i></button>
                        </div>
                    </div>

                </div>
            </footer>



            {/* <section className="travel-advice-section py-5">
                <h2 className="section-title mb-4 fw-bold">Travel Tips and Advice</h2>
                <div className="d-flex">
                    <div className="container">
                        <div className="row align-items-center g-4">
                            {/* <!-- Image Column --> */}
            {/* <div className="col-md-5">
                                <img src="{img1}"
                                    alt="Ice Cream"
                                    className="img-fluid rounded-4 travel-img" />
                            </div> */}

            {/* <!-- Text Column --> */}
            {/* <div className="col-md-7">
                                <h4 className="content-title fw-bold">East Village Ice Cream Crawl</h4>
                                <p className="text-muted">
                                    We will stop at five different world-class ice cream shops on this 1.5 mile 1.5 hour tour. At each ice cream store
                                    we’ll explore the story behind the business and see what makes the ice cream unique as you savor every…
                                </p>
                                <div className="info-row d-flex gap-4 text-muted small align-items-center mt-3">
                                    <span><i className="bi bi-calendar-event me-1"></i>Today</span>
                                    <span><i className="bi bi-person me-1"></i>Maria Philips</span>
                                    <span><i className="bi bi-chat-dots me-1"></i>2</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="container">
                        <h2 className="section-title mb-4 fw-bold">Travel Tips and Advice</h2>
                        <div className="row align-items-center g-4"> */}
            {/* <!-- Image Column --> */}
            {/* <div className="col-md-5">
                                <img src="{img1}"
                                    alt="Ice Cream"
                                    className="img-fluid rounded-4 travel-img" />
                            </div> */}

            {/* <!-- Text Column --> */}
            {/* <div className="col-md-7">
                                <h4 className="content-title fw-bold">East Village Ice Cream Crawl</h4>
                                <p className="text-muted">
                                    We will stop at five different world-class ice cream shops on this 1.5 mile 1.5 hour tour. At each ice cream store
                                    we’ll explore the story behind the business and see what makes the ice cream unique as you savor every…
                                </p>
                                <div className="info-row d-flex gap-4 text-muted small align-items-center mt-3">
                                    <span><i className="bi bi-calendar-event me-1"></i>Today</span>
                                    <span><i className="bi bi-person me-1"></i>Maria Philips</span>
                                    <span><i className="bi bi-chat-dots me-1"></i>2</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

        </>
    );
};

export default TravelSection;

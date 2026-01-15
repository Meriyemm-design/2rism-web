import "bootstrap/dist/css/bootstrap.min.css"
import img from "../Assets/images/logo.webp"
import img2 from "../Assets/images/user_photo.webp"
import { Link } from "react-router-dom"
import { IoIosGlobe } from "react-icons/io"
// import OffcanvasNavbar from "./OffcanvasNavbar"

export const Header = () => {
  return (
    <>
      {/* Desktop Navbar */}
      <section className="custom-navbar custom-navbar-expand">
        <div className="custom-nav-container">
          <a className="custom-navbar-brand" href="#">
            <img src={img } alt="Logo" width="80" height="40" className="custom-logo" />
          </a>
          <div className="custom-menu d-flex">
            <ul className="custom-navbar-nav d-flex flex-row">
              <li className="custom-nav-item">
                <a className="custom-nav-link active" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="custom-nav-item">
                <Link to="#" className="custom-nav-link">
                  Hotels
                </Link>
              </li>
              <li className="custom-nav-item">
                <Link to="#" className="custom-nav-link">
                  Restaurant
                </Link>
              </li>
              <li className="custom-nav-item">
                <Link to="#" className="custom-nav-link">
                  Tours
                </Link>
              </li>
              <li className="custom-nav-item">
                <Link to="#" className="custom-nav-link">
                  Destinations
                </Link>
              </li>
              <li className="custom-nav-item">
                <Link to="#" className="custom-nav-link">
                  Activities
                </Link>
              </li>
              <li className="custom-nav-item">
                <Link to="#" className="custom-nav-link">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="custom-user-text d-flex align-items-center position-relative">
            <div className="custom-text me-2">
              <small className="muted-text mb-0">Holla,</small>
              <h6 className="text-normal">Ales Nestril</h6>
            </div>
            <div className="position-relative">
              <img src={img2 || "/placeholder.svg"} alt="User" width="50" height="50" className="rounded-circle me-2" />
              <span className="status-indicator"></span>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-panel">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="hero__content">
                <h1 className="header-title">Discover the most engaging places</h1>
                <button className="button mt-1">
                  <i className="ri-global-line"></i>
                  Discover on 3D Globe
                </button>
              </div>

              <div className="search-bar">
                <div className="search-option">
                  <i className="ri-map-pin-line"></i>
                  <div>
                    <label>Location</label>
                    <p>Explore nearby destinations</p>
                  </div>
                </div>
                <div className="search-option">
                  <i className="ri-riding-fill"></i>
                  <div>
                    <label>Activity</label>
                    <p>All Activities</p>
                  </div>
                </div>
                <div className="search-option">
                  <i className="ri-calendar-event-line"></i>
                  <div>
                    <label>When</label>
                    <p>Choose a Date</p>
                  </div>
                </div>
                <div className="search-option">
                  <i className="ri-group-line"></i>
                  <div>
                    <label>Guests</label>
                    <p>1 guest</p>
                  </div>
                </div>
                <div className="search-button">
                  <i className="ri-search-line"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

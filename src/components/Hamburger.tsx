import { Link } from "react-router-dom"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import Logo from "../Assets/images/logo.webp"
import img2 from "../Assets/images/user_photo.webp"

const OffcanvasNavbar = () => {
  return (
    <nav className="custom-offcanvas-navbar navbar navbar-dark fixed-top d-lg-none">
      <div className="container custom-offcanvas-container">
        <a className="custom-offcanvas-brand navbar-brand" href="#">
          <img src={Logo || "/placeholder.svg"} alt="Logo" width="80" height="40" className="custom-offcanvas-logo" />
        </a>

        {/* User info visible on mobile/tablet */}
        <div className="d-flex align-items-center">
          <div className="position-relative d-flex d-sm-none">
            <img src={img2 || "/placeholder.svg"} alt="User" width="40" height="40" className="rounded-circle" />
            <span className="status-indicator"></span>
          </div>

          <button
            className="custom-offcanvas-toggler navbar-toggler ms-2"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#customOffcanvasMenu"
            aria-controls="customOffcanvasMenu"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>

        <div
          className="custom-offcanvas-menu offcanvas offcanvas-end text-bg-dark"
          tabIndex={-1}
          id="customOffcanvasMenu"
          aria-labelledby="customOffcanvasMenuLabel"
        >
          <div className="custom-offcanvas-header offcanvas-header">
            <h5 className="offcanvas-title" id="customOffcanvasMenuLabel">
              Menu
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            ></button>
          </div>
          <div className="custom-offcanvas-body offcanvas-body">
            <ul className="custom-offcanvas-nav navbar-nav ">
              <li className="nav-item">
                <Link to="#" className="nav-link active">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="#" className="nav-link">
                  Hotels
                </Link>
              </li>
              <li className="nav-item">
                <Link to="#" className="nav-link">
                  Restaurant
                </Link>
              </li>
              <li className="nav-item">
                <Link to="#" className="nav-link">
                  Tours
                </Link>
              </li>
              <li className="nav-item">
                <Link to="#" className="nav-link">
                  Destinations
                </Link>
              </li>
              <li className="nav-item">
                <Link to="#" className="nav-link">
                  Activities
                </Link>
              </li>
              <li className="nav-item">
                <Link to="#" className="nav-link">
                  Contact
                </Link>
              </li>
            </ul>
            <div className="custom-offcanvas-user d-flex gap-3">
              <div className="custom-offcanvas-user-text ">
                <small className="text mb-0">Holla,</small>
                <h6 className="text-normal">Ales Nestril</h6>
              </div>
              <div className="position-relative">
                <img
                  src={img2 || "/placeholder.svg"}
                  alt="User"
                  width="50"
                  height="50"
                  className="rounded-circle me-2"
                />
                <span className="status-indicator"></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default OffcanvasNavbar

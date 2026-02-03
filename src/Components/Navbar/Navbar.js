import "./Navbar.css";
import image1 from "../Images/logo.jpg";

function Navbar() {
  return (
    <div className="container">
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <img className="nav-logo" src={image1} alt="logo" />
            <p>
              quality <span>contracts</span>
            </p>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav mx-auto">
              <li className="nav-item">
                <a className="nav-link " aria-current="page" href="#">
                  find jobs
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  for recruiters
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  resources
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled">how it works</a>
              </li>
              <li className="nav-item">
                <a className="nav-link disabled">contact us</a>
              </li>
            </ul>
            <button type="button" className="btn btn-light">
              post a job
            </button>
            <button type="button" className="btn btn-dark">
              sign in
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;

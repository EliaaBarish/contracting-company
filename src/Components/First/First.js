import "./First.css";
import image2 from "../Images/first.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";

function First() {
  return (
    <>
      <div className="first">
        <img className="first-img" src={image2} alt="first" />
        <div className="first-cont">
          <div className="first-title">
            the best way to find high quality contract opportunities
          </div>
          <div className="first-dis">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod
            tempor incididunt ut labore et dolore magna aliqua.
          </div>
          <div className="first-form">
            <form className="d-flex" role="search">
              <input
                className="first-form-bar me-2"
                type="search"
                placeholder="Search for job title"
                aria-label="Search"
              />
              <button
                className="first-form-but btn btn-outline-success"
                type="submit"
              >
                Search now
              </button>
            </form>
          </div>
          <div className="first-ul">
            <ul>
              <li>sr. uI Designer</li>
              <li>backend dev</li>
              <li>frontend dev</li>
              <li>sr. digital man</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default First;

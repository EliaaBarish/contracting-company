import "./Third.css";
import image8 from "../Images/third.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

function Third() {
  return (
    <>
      <div className="thi">
        <img className="thi-img" src={image8} alt="thir" />
        <h1 className="thi-title">
          The easiest way to find high quality contract opportunities
        </h1>
        <ul className="thi-list">
          <FontAwesomeIcon icon={faCheck} className="thi-icon" />
          <li>Relevant roles delivered directly to your inbox</li>
          <FontAwesomeIcon icon={faCheck} className="thi-icon" />
          <li>Powerful search functionality</li>
          <FontAwesomeIcon icon={faCheck} className="thi-icon" />
          <li>Hundreds of opportunities added daily</li>
          <FontAwesomeIcon icon={faCheck} className="thi-icon" />
          <li>Easily review rate</li>
          <FontAwesomeIcon icon={faCheck} className="thi-icon" />
          <li>IR35 and remote working status</li>
        </ul>
        <button className="thi-button">discover more!</button>
      </div>
    </>
  );
}

export default Third;

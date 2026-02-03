import "./Eighth.css";
import image28 from "../Images/eight.png";

function Eighth() {
  return (
    <>
      <div className="eighth ">
        <div className="eighth-cont">
          <div className="eighth-logo">
            <img className="logo-logo" src={image28} alt="logo" />
            <p className="logo-text">quality contracts</p>
          </div>
          <ul className="eighth-list">
            <li>about</li>
            <li>privacy</li>
            <li>cookies</li>
            <li>terms</li>
            <li>contact</li>
          </ul>
          <div className="eighth-fin">
            <p>copyright &copy;fan.gg 2022</p>
            <button className="eighth-button">Follow Us</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Eighth;

import "./Sec.css";
import image2 from "../Images/sec.jpg";
import image3 from "../Images/sec-1.jpg";
import image4 from "../Images/sec-2.jpg";
import image5 from "../Images/sec-3.jpg";
import image6 from "../Images/sec-4.jpg";
import image7 from "../Images/sec-5.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleRight } from "@fortawesome/free-solid-svg-icons";

function Sec() {
  return (
    <>
      <div className="sec">
        <img className="sec-img" src={image2} alt="sec" />
        <div className="sec-con">
          <div className="sec-con-first">
            <p>we have it all!</p>
            <div className="sec-con-first-det">
              <div className="det-num">
                <h2>2400+</h2>
                <h6>jobs listed</h6>
                <div className="icon">
                  <FontAwesomeIcon icon={faAngleRight} />
                </div>
              </div>
              <div className="det-num">
                <h2>1450+</h2>
                <h6>outside IR35 </h6>
                <div className="icon">
                  <FontAwesomeIcon icon={faAngleRight} />
                </div>
              </div>
              <div className="det-num">
                <h2>1900+</h2>
                <h6>remote working</h6>
                <div className="icon">
                  <FontAwesomeIcon icon={faAngleRight} />
                </div>
              </div>
            </div>
            <h6 className="discrip">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod temporq incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis estoi nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat fer Duis aute
              irure dolor in reprehenderit in voluptate velit esse cillum dolore
              eurostal fugiat nulla pariatur. Excepteur sint occaecat cupidatat
              non proident, sunt in festi culpa qui officia deserunt mollit anim
              id est laborum
            </h6>
            <div className="first-btn">
              <button type="button" className="btn btn-dark first-btn-first ">
                post a job
              </button>
              <button type="button" className="btn btn-dark first-btn-second">
                free signup
              </button>
            </div>
          </div>

          <div className="sec-con-second">
            <div className="second-cont">
              <img className="second-img1" src={image3} alt="sec-1" />
              <img className="second-img2" src={image4} alt="sec-2" />
              <img className="second-img3" src={image5} alt="sec-3" />
              <img className="second-img5" src={image7} alt="sec-5" />
              <img className="second-img4" src={image6} alt="sec-4" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sec;

import "./Fifth.css";
import image11 from "../Images/fifth-1.jpg";
import image12 from "../Images/fifth-2.jpg";
import image13 from "../Images/fifth-3.jpg";
import image14 from "../Images/fifth-4.jpg";
import image15 from "../Images/fifth-5.jpg";
import image16 from "../Images/fifth-6.jpg";
import image17 from "../Images/fifth-7.jpg";
import image18 from "../Images/fifth-img.jpg";
import image19 from "../Images/fifth-la-1.png";
import image20 from "../Images/fifth-la-2.png";
import image21 from "../Images/fifth-la-3.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

function Fifth() {
  return (
    <>
      <div className="fifth">
        <div className="fifth-intro">
          <h5 className="intro-stitle">our opportunities</h5>
          <h2 className="intro-title">explore offers</h2>
          <h6 className="intro-disc">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod temporq incididunt ut labore et dolore magna aliqua.
          </h6>
        </div>

        <div className="fifth-mid">
          <ul className="mid-list">
            <li>technology</li>
            <li>business</li>
            <li>change</li>
            <li>senior appointments</li>
          </ul>
          <FontAwesomeIcon icon={faArrowLeft} className="fifth-icon-left" />
          <FontAwesomeIcon icon={faArrowRight} className="fifth-icon-right" />

          <div className="mid-pics">
            <img src={image11} alt="fifth-11" />
            <img src={image12} alt="fifth-12" />
            <img src={image13} alt="fifth-13" />
            <img src={image14} alt="fifth-14" />
            <img src={image15} alt="fifth-15" />
            <img src={image16} alt="fifth-16" />
            <img src={image17} alt="fifth-17" />
          </div>

          <div className="mid-last">
            <img className="mid-last-img" src={image18} alt="midlast" />
            <div className="mid-last-cont">
              <div className="last-one">
                <img className="small-img" src={image19} alt="small-img" />
                <h6 className="last-one-title">no endless scrolling</h6>
                <p className="last-one-disc">
                  Tell us what you’re looking for and we’ll only show you the
                  most relevent job opportunities that fits
                </p>
              </div>
              <div className="last-one">
                <img className="small-img" src={image20} alt="small-img" />
                <h6 className="last-one-title">high quality</h6>
                <p className="last-one-disc">
                  All opportunities are individually curated to ensure only the
                  highest quality are uploaded to the platform
                </p>
              </div>
              <div className="last-one">
                <img className="small-img" src={image21} alt="small-img" />
                <h6 className="last-one-title">fluff-Free job descriptions</h6>
                <p className="last-one-disc">
                  All roles clearly outline the rate, IR35 status and
                  possibility of remote working without any unnecessary details
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Fifth;

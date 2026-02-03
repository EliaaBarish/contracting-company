import "./Sixth.css";
import image22 from "../Images/sixth.jpg";
import image23 from "../Images/sixth-1.jpg";
import image24 from "../Images/sixth-2.jpg";
import image25 from "../Images/sixth-3.jpg";

function Sixth() {
  return (
    <>
      <div className="sixth">
        <img className="sixth-img" src={image22} alt="sixth" />
        <div className="sixth-cont">
          <h6 className="cont-stitle">easy & fast</h6>
          <h1 className="cont-title">get your next job in 3 steps</h1>
          <div className="cont-card">
            <img className="cont-card-img" src={image23} alt="sixth-1" />
            <div className="card-text">
              <h6>creat a profile</h6>
              <p>
                it takes 60 seconds to sign-up and create your free skills
                profile.
              </p>
            </div>
          </div>
          <div className="cont-card">
            <img className="cont-card-img" src={image24} alt="sixth-2" />
            <div className="card-text">
              <h6>creat a profile</h6>
              <p>
                We match your profile directly to the available opportunities so
                you don't waste time
              </p>
            </div>
          </div>
          <div className="cont-card">
            <img className="cont-card-img" src={image25} alt="sixth-3" />
            <div className="card-text">
              <h6>creat a profile</h6>
              <p>
                After applying for the job, Your CV will be sent directly to the
                hiring manager.
              </p>
            </div>
          </div>
          <button className="cont-button">get started now!</button>
          <div className="cont-last">
            <h6 className="last-h6">subscribe now</h6>
            <h1 className="last-h1">newsletter for more!</h1>
            <p className="last-p">
              Subscribe to get information, latest news and other interesting
              offers about Quality Contracts
            </p>
            <div className="last-button-div">
              <button className="last-button">signup now!</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Sixth;

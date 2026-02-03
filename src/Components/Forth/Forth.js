import "./Forth.css";
import image9 from "../Images/forth.jpg";
import image10 from "../Images/forth-1.jpg";

function Forth() {
  return (
    <>
      <div className="forth container">
        <img className="forth-img" src={image9} alt="forth" />
        <div className="forth-cont">
          <div className="cont-one">
            <h5 className="one-stitle">we care about you</h5>
            <h1 className="one-title">how quality contracts work for you!</h1>
            <p className="one-disc">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod temporq incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis estoi nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat fer Duis aute
              irure dolor in reprehenderit in voluptate velit esse cillum dolore
              eurostal Lorem ipsum dolor sit amet, consectetur adipiscing elit,
              sed do eiusmod temporq incididunt ut labore et dolore magna
              aliqua. Ut enim ad minim veniam, quis estoi nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo consequat fer Duis
              aute irure dolor in reprehenderit in voluptate velit esse cillum
              dolore eurostal fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in festi culpa qui officia deserunt
              mollit anim id est laborum
            </p>
            <button className="one-button">disconver more!</button>
          </div>

          <div className="cont-two">
            <img className="cont-two-img" src={image10} alt="vid" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Forth;

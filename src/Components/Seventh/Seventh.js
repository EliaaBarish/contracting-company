import "./Seventh.css";
import image26 from "../Images/seventh-1.jpg";
import image27 from "../Images/seventh-2.jpg";

function Sevneth() {
  return (
    <>
      <div className="seventh">
        <h6 className="seventh-stitle">blog feed</h6>
        <h1 className="seventh-title">our recent articles</h1>
        <div className="seventh-cont">
          <div className="seventh-cont-card container">
            <div className="sev-card">
              <img className="sev-card-img" src={image26} alt="card" />
              <h6>blog post title</h6>
              <p>
                Sed ut perspiciatis unde omnis iste natus errorsit voluptatem
                accusantium dolorer emque laudantium, totam rem aperiam, eaque
                ipsaquae abillo inventore veritatiq s et quasi architecto
                beataevitae dictasunt explicabo. Nemo enim ipsam vouptatr em
                quia voluptas sit aspernaturm quia voluptas sit aspernat.
              </p>
            </div>
            <div className="sev-card">
              <img className="sev-card-img" src={image27} alt="card" />
              <h6>blog post title</h6>
              <p>
                Sed ut perspiciatis unde omnis iste natus errorsit voluptatem
                accusantium dolorer emque laudantium, totam rem aperiam, eaque
                ipsaquae abillo inventore veritatiq s et quasi architecto
                beataevitae dictasunt explicabo. Nemo enim ipsam vouptatr em
                quia voluptas sit aspernaturm quia voluptas sit aspernat.
              </p>
            </div>
          </div>
        </div>
        <button className="seventh-button">show all blog posts</button>
      </div>
    </>
  );
}

export default Sevneth;

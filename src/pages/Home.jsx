import { Link } from "react-router-dom";
import englouti from "../assets/images/angels/englouti.jpg";

export default function Home() {
    return (
      <div className="landing">
        <img
          src={englouti}
          alt="Figure emerging from water, ANGELS project"
        />

        <div className="landing-overlay">
          <h1>ANGELS / ENGELS / ANGES</h1>
  
          <nav>
            <Link to="/fr/Angels">Projet</Link>
            <Link to="/fr/Bio">Biographie</Link>
          </nav>
        </div>
      </div>
    );
  }

import { Link } from "react-router-dom";
import "./Home.css";

import earthquakeImage from "../assets/disasters/earthquake.jpg";
import floodImage from "../assets/disasters/flood.jpg";
import cycloneImage from "../assets/disasters/cyclone.jpg";
import fireImage from "../assets/disasters/fire.jpg";

const disasters = [
  {
    id: "earthquake",
    number: "01",
    label: "GROUND SHAKING",
    title: "EARTHQUAKE",
    description:
      "Learn what causes earthquakes and what you should do before, during and after strong ground shaking.",
    image: earthquakeImage,
  },
  {
    id: "flood",
    number: "02",
    label: "RISING WATER",
    title: "FLOOD",
    description:
      "Understand flood risks, warning signs, evacuation procedures and how to protect yourself and your family.",
    image: floodImage,
  },
  {
    id: "cyclone",
    number: "03",
    label: "EXTREME STORM",
    title: "CYCLONE",
    description:
      "Prepare for powerful winds, heavy rainfall, storm surges and other dangers caused by cyclones.",
    image: cycloneImage,
  },
  {
    id: "fire",
    number: "04",
    label: "RAPID SPREAD",
    title: "FIRE",
    description:
      "Learn fire prevention, evacuation procedures and the essential actions to take during a fire emergency.",
    image: fireImage,
  },
];

function Home() {
  return (
    <main className="home-page">

      {/* =========================
          HERO
      ========================== */}

      <section className="home-hero">

        <div className="hero-grid" />

        <div className="hero-glow" />

        <div className="hero-inner">

          <div className="hero-badge">
            <span />
            DISASTER AWARENESS PLATFORM
          </div>

          <h1 className="hero-title">
            <span className="solid-text">BE READY.</span>
            <span className="outline-text">STAY SAFE.</span>
          </h1>

          <p className="hero-description">
            Understand disaster risks, learn life-saving safety measures
            and prepare yourself before an emergency happens.
          </p>

          <div className="hero-actions">

            <Link to="/disasters" className="hero-primary">
              Explore Disasters
              <span>→</span>
            </Link>

            <Link to="/safety-guide" className="hero-secondary">
              Safety Guide
            </Link>

          </div>

          <div className="hero-scroll">
            <span className="scroll-line" />
            <span>SCROLL TO EXPLORE</span>
          </div>

        </div>
      </section>


      {/* =========================
          DISASTER SECTION
      ========================== */}

      <section className="disaster-section">

        <div className="section-heading">

          <div>
            <span className="section-label">
              KNOW THE RISKS
            </span>

            <h2>
              DISASTER
              <br />
              <span>AWARENESS</span>
            </h2>
          </div>

          <p>
            Explore the most common natural and emergency hazards.
            Learn what to expect and how to respond when an emergency strikes.
          </p>

        </div>


        {/* DISASTER CARDS */}

        <div className="disaster-grid">

          {disasters.map((disaster) => (

            <Link
              key={disaster.id}
              to={`/disasters/${disaster.id}`}
              className="disaster-card"
            >

              <div className="card-image">

                <img
                  src={disaster.image}
                  alt={disaster.title}
                />

                <div className="image-overlay" />

                <span className="card-number">
                  {disaster.number}
                </span>

              </div>

              <div className="card-info">

                <span className="card-label">
                  {disaster.label}
                </span>

                <h3>
                  {disaster.title}
                </h3>

                <p>
                  {disaster.description}
                </p>

                <div className="card-link">
                  LEARN SAFETY MEASURES
                  <span>→</span>
                </div>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* =========================
          BOTTOM CTA
      ========================== */}

      <section className="home-cta">

        <div>

          <span className="section-label">
            PREPARE BEFORE IT HAPPENS
          </span>

          <h2>
            KNOWLEDGE
            <br />
            <span>CAN SAVE LIVES.</span>
          </h2>

        </div>

        <Link to="/safety-guide" className="cta-button">
          View Safety Guide
          <span>→</span>
        </Link>

      </section>

    </main>
  );
}

export default Home;
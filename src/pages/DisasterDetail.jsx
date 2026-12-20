import { Link, useParams } from "react-router-dom";

import earthquakeImage from "../assets/disasters/earthquake.jpg";
import floodImage from "../assets/disasters/flood.jpg";
import cycloneImage from "../assets/disasters/cyclone.jpg";
import fireImage from "../assets/disasters/fire.jpg";

import "./DisasterDetail.css";

const disasterData = {
  earthquake: {
    name: "Earthquake",
    type: "GROUND SHAKING",
    image: earthquakeImage,

    intro:
      "Earthquakes happen when energy is suddenly released beneath the Earth's surface, causing the ground to shake.",

    before: [
      "Prepare an emergency kit.",
      "Secure heavy furniture and objects.",
      "Identify safe places inside your home.",
      "Practice Drop, Cover and Hold On.",
    ],

    during: [
      "Drop to your hands and knees.",
      "Cover your head and neck.",
      "Hold on until the shaking stops.",
      "Stay away from windows and glass.",
    ],

    after: [
      "Check yourself and others for injuries.",
      "Move away from damaged structures.",
      "Expect aftershocks.",
      "Follow official emergency instructions.",
    ],
  },

  flood: {
    name: "Flood",
    type: "RISING WATER",
    image: floodImage,

    intro:
      "Flooding occurs when water covers normally dry land. Fast-moving floodwater can be extremely dangerous.",

    before: [
      "Know whether your area is flood-prone.",
      "Keep emergency supplies ready.",
      "Know your evacuation route.",
      "Monitor official weather warnings.",
    ],

    during: [
      "Move to higher ground.",
      "Never walk or drive through moving floodwater.",
      "Follow evacuation instructions.",
      "Stay away from electrical equipment in wet areas.",
    ],

    after: [
      "Avoid contaminated water.",
      "Do not return until authorities say it is safe.",
      "Watch for damaged roads and buildings.",
      "Document damage if it is safe to do so.",
    ],
  },

  cyclone: {
    name: "Cyclone",
    type: "EXTREME STORM",
    image: cycloneImage,

    intro:
      "Cyclones are powerful rotating storms that can bring destructive winds, heavy rain and flooding.",

    before: [
      "Monitor official cyclone warnings.",
      "Secure loose objects around your home.",
      "Prepare food, water and medicines.",
      "Know your evacuation location.",
    ],

    during: [
      "Stay indoors and away from windows.",
      "Keep emergency communications available.",
      "Do not go outside during the eye of the storm.",
      "Follow evacuation orders.",
    ],

    after: [
      "Avoid fallen power lines.",
      "Stay away from flooded roads.",
      "Check your surroundings for structural damage.",
      "Continue monitoring official updates.",
    ],
  },

  fire: {
    name: "Fire",
    type: "RAPID FIRE",
    image: fireImage,

    intro:
      "Fires can spread rapidly and produce dangerous smoke. Early detection and quick evacuation are critical.",

    before: [
      "Install and test smoke alarms.",
      "Keep exits clear.",
      "Store flammable materials safely.",
      "Create and practice a fire escape plan.",
    ],

    during: [
      "Alert everyone nearby.",
      "Leave the building immediately.",
      "Stay low if there is smoke.",
      "Never use an elevator during a fire.",
    ],

    after: [
      "Do not re-enter a damaged building.",
      "Wait for emergency services to declare the area safe.",
      "Seek medical attention if needed.",
      "Report hazards to authorities.",
    ],
  },
};

function DisasterDetail() {
  const { type } = useParams();

  const disaster = disasterData[type];

  if (!disaster) {
    return (
      <main className="detail-page">
        <div className="detail-not-found">
          <h1>Disaster not found</h1>

          <Link to="/disasters">
            ← Back to disasters
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="detail-page">

      <section className="detail-hero">

        <img
          src={disaster.image}
          alt={disaster.name}
        />

        <div className="detail-overlay" />

        <div className="detail-hero-content">

          <Link
            to="/disasters"
            className="back-link"
          >
            ← ALL DISASTERS
          </Link>

          <span className="detail-type">
            {disaster.type}
          </span>

          <h1>
            {disaster.name}
          </h1>

          <p>
            {disaster.intro}
          </p>

        </div>

      </section>


      <section className="safety-sections">

        <SafetyBlock
          number="01"
          title="Before"
          items={disaster.before}
        />

        <SafetyBlock
          number="02"
          title="During"
          items={disaster.during}
        />

        <SafetyBlock
          number="03"
          title="After"
          items={disaster.after}
        />

      </section>

    </main>
  );
}


function SafetyBlock({ number, title, items }) {
  return (
    <section className="safety-block">

      <div className="safety-heading">
        <span>{number}</span>
        <h2>{title}</h2>
      </div>

      <div className="safety-list">

        {items.map((item, index) => (
          <div
            className="safety-item"
            key={index}
          >
            <span>✓</span>
            <p>{item}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

export default DisasterDetail;
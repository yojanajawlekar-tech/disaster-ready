import React from "react";
import { useNavigate, useParams } from "react-router-dom";

import earthquakeImage from "../assets/earthquake.jpg";
import floodImage from "../assets/flood.jpg";
import cycloneImage from "../assets/cyclone.jpg";
import fireImage from "../assets/fire.jpg";

const disasterData = {
  earthquake: {
    name: "EARTHQUAKE",
    icon: "🌎",
    image: earthquakeImage,
    overview:
      "An earthquake is the sudden shaking of the ground caused by movement beneath the Earth's surface. Being prepared can reduce injuries and help protect your family.",
    before: [
      "Prepare an emergency kit.",
      "Identify safe places inside your home.",
      "Secure heavy furniture and objects.",
      "Create an emergency communication plan.",
      "Keep important documents in a safe place.",
    ],
    during: [
      "Drop, Cover and Hold On.",
      "Stay away from windows and glass.",
      "Do not use elevators.",
      "If you are outside, move away from buildings and power lines.",
      "Stay calm and follow emergency instructions.",
    ],
    after: [
      "Check yourself and others for injuries.",
      "Move away from damaged buildings.",
      "Check for gas leaks and damaged electrical wires.",
      "Listen to official emergency information.",
      "Be prepared for aftershocks.",
    ],
  },

  flood: {
    name: "FLOOD",
    icon: "🌊",
    image: floodImage,
    overview:
      "Floods occur when water covers normally dry land. Flood water can be dangerous and may contain debris, contaminants and hidden hazards.",
    before: [
      "Monitor weather and flood warnings.",
      "Prepare an emergency kit.",
      "Move important belongings to higher areas.",
      "Know your evacuation route.",
      "Keep emergency contact numbers available.",
    ],
    during: [
      "Move to higher ground.",
      "Do not walk or drive through flood water.",
      "Follow evacuation instructions.",
      "Stay away from electrical equipment in wet areas.",
      "Keep listening to official emergency information.",
    ],
    after: [
      "Avoid contaminated flood water.",
      "Do not enter damaged buildings until they are declared safe.",
      "Check for electrical and structural hazards.",
      "Use safe drinking water.",
      "Continue following official instructions.",
    ],
  },

  cyclone: {
    name: "CYCLONE",
    icon: "🌪️",
    image: cycloneImage,
    overview:
      "A cyclone is a powerful weather system that can bring strong winds, heavy rainfall and flooding. Early preparation can help protect lives and property.",
    before: [
      "Monitor official weather warnings.",
      "Secure doors, windows and loose outdoor objects.",
      "Prepare food, water and emergency supplies.",
      "Charge phones and emergency devices.",
      "Know your nearest safe shelter.",
    ],
    during: [
      "Stay indoors and away from windows.",
      "Keep listening to official warnings.",
      "Do not go outside during strong winds.",
      "Avoid flooded roads and areas.",
      "Follow evacuation instructions when given.",
    ],
    after: [
      "Wait for official confirmation before going outside.",
      "Avoid fallen power lines.",
      "Stay away from damaged buildings.",
      "Check family members and neighbors.",
      "Report dangerous conditions to authorities.",
    ],
  },

  fire: {
    name: "FIRE",
    icon: "🔥",
    image: fireImage,
    overview:
      "Fire can spread quickly and produce dangerous smoke. Knowing how to react immediately can save lives.",
    before: [
      "Install and test smoke alarms.",
      "Keep fire extinguishers accessible.",
      "Create and practice an escape plan.",
      "Keep flammable materials away from heat sources.",
      "Teach children basic fire safety.",
    ],
    during: [
      "Raise the alarm and alert others.",
      "Leave the building immediately.",
      "Stay low if there is smoke.",
      "Never use an elevator during a fire.",
      "Call emergency services from a safe location.",
    ],
    after: [
      "Do not return to the building until authorities say it is safe.",
      "Avoid damaged electrical equipment.",
      "Check for injuries.",
      "Follow instructions from emergency responders.",
      "Report remaining hazards.",
    ],
  },
};

function DisasterDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const disaster = disasterData[id];

  if (!disaster) {
    return (
      <section
        style={{
          minHeight: "70vh",
          padding: "100px 7%",
          background: "#06131e",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1>Disaster Not Found</h1>

        <p style={{ marginTop: "15px" }}>
          The disaster information you are looking for does not exist.
        </p>

        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "25px",
            padding: "14px 24px",
            background: "#ff6418",
            color: "white",
            border: "none",
            borderRadius: "4px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          BACK TO HOME
        </button>
      </section>
    );
  }

  return (
    <section className="disaster-details">

      <div
        className="disaster-details-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(3, 12, 18, 0.65),
              rgba(3, 12, 18, 0.85)
            ),
            url(${disaster.image})
          `,
        }}
      >
        <div className="disaster-details-hero-content">
          <div className="details-icon">
            {disaster.icon}
          </div>

          <h1>{disaster.name}</h1>

          <p>BE PREPARED. STAY SAFE.</p>
        </div>
      </div>

      <div className="disaster-details-content">

        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← BACK TO DISASTERS
        </button>

        <div className="details-section">
          <div className="details-label">
            DISASTER INFORMATION
          </div>

          <h2>ABOUT {disaster.name}</h2>

          <p>{disaster.overview}</p>
        </div>

        <div className="safety-section">

          <div className="safety-card before-card">
            <h2>🛡️ BEFORE</h2>

            <ul>
              {disaster.before.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="safety-card during-card">
            <h2>🚨 DURING</h2>

            <ul>
              {disaster.during.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="safety-card after-card">
            <h2>✅ AFTER</h2>

            <ul>
              {disaster.after.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

        </div>

        <div className="details-bottom">

          <h2>KNOWLEDGE SAVES LIVES.</h2>

          <p>
            Stay informed, stay prepared and help your community
            stay safe.
          </p>

          <button onClick={() => navigate("/")}>
            ← EXPLORE OTHER DISASTERS
          </button>

        </div>

      </div>

    </section>
  );
}

/* THIS IS THE IMPORTANT LINE */
export default DisasterDetails;
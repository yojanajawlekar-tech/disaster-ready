import React from "react";
import { useNavigate } from "react-router-dom";
import "./Disasters.css";

import cycloneImage from "../assets/cyclone.jpg";
import earthquakeImage from "../assets/earthquake.jpg";
import floodImage from "../assets/flood.jpg";
import fireImage from "../assets/fire.jpg";

const disasters = [
  {
    id: "cyclone",
    title: "CYCLONE",
    image: cycloneImage,
    icon: "🌪️",
    description:
      "Learn how to stay safe before, during and after a cyclone.",
  },
  {
    id: "earthquake",
    title: "EARTHQUAKE",
    image: earthquakeImage,
    icon: "🌎",
    description:
      "Understand earthquake safety and emergency preparedness.",
  },
  {
    id: "flood",
    title: "FLOOD",
    image: floodImage,
    icon: "🌊",
    description:
      "Learn what to do before, during and after a flood.",
  },
  {
    id: "fire",
    title: "FIRE",
    image: fireImage,
    icon: "🔥",
    description:
      "Learn fire prevention, evacuation and emergency response.",
  },
];

function Disasters() {
  const navigate = useNavigate();

  const openDisaster = (id) => {
    navigate(`/disasters/${id}`);
  };

  return (
    <section className="disasters" id="disasters">

      <div className="section-title">
        <h2>LEARN • PREPARE • RESPOND</h2>

        <p>KNOW YOUR DISASTERS</p>

        <span>
          Understand different disasters and learn how to protect
          yourself, your family and your community.
        </span>
      </div>

      <div className="disaster-grid">

        {disasters.map((disaster) => (
          <div className="disaster-card" key={disaster.id}>

            <img
              src={disaster.image}
              alt={disaster.title}
              className="disaster-image"
            />

            <div className="card-content">

              <div className="card-icon">
                {disaster.icon}
              </div>

              <h3>{disaster.title}</h3>

              <p>
                {disaster.description}
              </p>

              <button
                onClick={() => openDisaster(disaster.id)}
              >
                LEARN MORE →
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Disasters;
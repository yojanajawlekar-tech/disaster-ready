import { Link } from "react-router-dom";
import earthquakeImage from "../assets/disasters/earthquake.jpg";

function Earthquake() {
  return (
    <section
      style={{
        minHeight: "100vh",
        paddingTop: "92px",
        background: "#050505",
        color: "#fff",
      }}
    >
      <div
        style={{
          width: "min(1400px, calc(100% - 70px))",
          margin: "0 auto",
          padding: "80px 0",
        }}
      >
        <Link
          to="/disasters"
          style={{
            color: "rgba(255,255,255,.6)",
            textDecoration: "none",
          }}
        >
          ← Back to disasters
        </Link>

        <p
          style={{
            marginTop: "70px",
            color: "#ff4938",
            letterSpacing: "4px",
            fontWeight: 800,
          }}
        >
          GROUND SHAKING
        </p>

        <h1
          style={{
            fontFamily: "Space Grotesk, sans-serif",
            fontSize: "clamp(70px, 12vw, 160px)",
            lineHeight: 0.85,
            textTransform: "uppercase",
            marginTop: "20px",
          }}
        >
          EARTHQUAKE
        </h1>

        <div
          style={{
            marginTop: "70px",
            height: "500px",
            borderRadius: "24px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,.12)",
          }}
        >
          <img
            src={earthquakeImage}
            alt="Earthquake damage"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>

        <p
          style={{
            maxWidth: "800px",
            marginTop: "45px",
            color: "rgba(255,255,255,.65)",
            fontSize: "18px",
            lineHeight: 1.8,
          }}
        >
          Learn what causes earthquakes and what you should do
          before, during and after strong ground shaking.
        </p>
      </div>
    </section>
  );
}

export default Earthquake;
import { Link } from "react-router-dom";

function Disasters() {
  return (
    <section
      style={{
        minHeight: "100vh",
        padding: "160px 7%",
        background: "#050505",
        color: "#fff",
      }}
    >
      <p
        style={{
          color: "#ff4938",
          letterSpacing: "4px",
          fontWeight: 800,
        }}
      >
        DISASTER LIBRARY
      </p>

      <h1
        style={{
          fontFamily: "Space Grotesk, sans-serif",
          fontSize: "clamp(60px, 9vw, 130px)",
          lineHeight: 0.9,
          marginTop: "25px",
        }}
      >
        KNOW THE
        <br />
        RISKS.
      </h1>

      <div style={{ marginTop: "60px" }}>
        <Link
          to="/disasters/earthquake"
          style={{
            color: "#fff",
            textDecoration: "none",
            border: "1px solid rgba(255,255,255,.2)",
            padding: "18px 25px",
            borderRadius: "12px",
            display: "inline-block",
          }}
        >
          Explore Earthquake →
        </Link>
      </div>
    </section>
  );
}

export default Disasters;
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <div className="logo">
          🚨 <span>Disaster</span> Ready
        </div>

        <div className="nav-links">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#risks">KNOW YOUR RISKS</a>
          <a href="#prepare">PREPARE</a>
          <a href="#involved">GET INVOLVED</a>
          <a href="#resources">RESOURCES</a>

          <button className="donate-btn">
            DONATE ❤️
          </button>
        </div>

      </nav>


      {/* ================= HERO SECTION ================= */}
      <section
        id="home"
        className="hero-section"
        style={{
          backgroundImage: "url('/rescue-bg.png')",
        }}
      >

        {/* Dark overlay */}
        <div className="hero-overlay"></div>

        <div className="hero-content">

          <p className="hero-label">
            DISASTER AWARENESS
          </p>

          <h1>
            BE PREPARED.
            <br />
            STAY SAFE.
            <br />
            <span>BUILD TOGETHER.</span>
          </h1>

          <p className="hero-text">
            Disasters can strike anywhere, anytime.
            <br />
            But together, we can save lives and
            <br />
            build stronger, safer communities.
          </p>

          <div className="hero-buttons">

            <button className="prepare-button">
              🛡️ GET PREPARED TODAY
            </button>

            <button className="watch-button">
              ▶ WATCH VIDEO
            </button>

          </div>

        </div>

      </section>


      {/* ================= STATISTICS ================= */}
      <section className="statistics">

        <div className="stat">
          <div className="stat-icon">⚠️</div>
          <div>
            <h3>328</h3>
            <p>Disasters This Year</p>
          </div>
        </div>

        <div className="stat">
          <div className="stat-icon">👥</div>
          <div>
            <h3>1.2M+</h3>
            <p>Communities Impacted</p>
          </div>
        </div>

        <div className="stat">
          <div className="stat-icon">🤝</div>
          <div>
            <h3>15K+</h3>
            <p>Volunteers Ready</p>
          </div>
        </div>

        <div className="stat">
          <div className="stat-icon">📋</div>
          <div>
            <h3>850K+</h3>
            <p>People Trained</p>
          </div>
        </div>

      </section>


      {/* ================= DISASTERS ================= */}
      <section id="risks" className="risks-section">

        <p className="section-label">
          KNOW YOUR RISKS
        </p>

        <h2>
          KNOWLEDGE. PREPARATION. ACTION.
        </h2>

        <p className="section-text">
          Explore essential information and tools to help you
          and your loved ones prepare for any disaster.
        </p>


        <div className="disaster-grid">

          {/* CYCLONE */}
          <div className="disaster-card">

            <div className="disaster-photo cyclone-photo">
              <div className="photo-label">
                🌪️
              </div>
            </div>

            <div className="card-content">

              <h3>CYCLONE</h3>

              <p>
                Learn how to stay safe during strong
                winds, heavy rainfall and severe storms.
              </p>

              <button>
                LEARN MORE →
              </button>

            </div>

          </div>


          {/* EARTHQUAKE */}
          <div className="disaster-card">

            <div className="disaster-photo earthquake-photo">
              <div className="photo-label">
                🌎
              </div>
            </div>

            <div className="card-content">

              <h3>EARTHQUAKE</h3>

              <p>
                Understand earthquake risks and learn
                what to do before, during and after.
              </p>

              <button>
                LEARN MORE →
              </button>

            </div>

          </div>


          {/* FLOOD */}
          <div className="disaster-card">

            <div className="disaster-photo flood-photo">
              <div className="photo-label">
                🌊
              </div>
            </div>

            <div className="card-content">

              <h3>FLOOD</h3>

              <p>
                Learn how to prepare for flooding and
                protect yourself and your family.
              </p>

              <button>
                LEARN MORE →
              </button>

            </div>

          </div>


          {/* FIRE */}
          <div className="disaster-card">

            <div className="disaster-photo fire-photo">
              <div className="photo-label">
                🔥
              </div>
            </div>

            <div className="card-content">

              <h3>FIRE</h3>

              <p>
                Discover fire safety tips and learn
                how to respond quickly during emergencies.
              </p>

              <button>
                LEARN MORE →
              </button>

            </div>

          </div>

        </div>

      </section>


      {/* ================= PREPARE SECTION ================= */}
      <section id="prepare" className="prepare-section">

        <div className="prepare-content">

          <p className="section-label">
            BE READY
          </p>

          <h2>
            PREPARE BEFORE
            <br />
            DISASTER STRIKES.
          </h2>

          <p>
            Having an emergency plan and disaster kit
            can make a life-saving difference.
          </p>

          <button className="orange-button">
            CREATE YOUR PLAN →
          </button>

        </div>

        <div className="prepare-box">

          <div className="prepare-icon">
            🎒
          </div>

          <h3>
            EMERGENCY KIT
          </h3>

          <p>
            Water, food, first-aid supplies,
            flashlight and essential medicines.
          </p>

        </div>

      </section>


      {/* ================= ABOUT ================= */}
      <section id="about" className="about-section">

        <p className="section-label">
          ABOUT DISASTER READY
        </p>

        <h2>
          PREPARATION SAVES LIVES.
        </h2>

        <p>
          Disaster Ready is an awareness platform designed
          to help people understand disaster risks, learn
          safety procedures and become better prepared for
          emergencies.
        </p>

      </section>


      {/* ================= FOOTER ================= */}
      <footer id="resources" className="footer">

        <div className="footer-logo">
          🚨 Disaster Ready
        </div>

        <p>
          Be prepared. Stay safe. Build together.
        </p>

        <div className="footer-links">

          <a href="#home">Home</a>
          <a href="#risks">Disasters</a>
          <a href="#prepare">Prepare</a>
          <a href="#about">About</a>

        </div>

        <p className="copyright">
          © 2026 Disaster Ready. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;
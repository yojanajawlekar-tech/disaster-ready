import "./App.css";

// ========================================
// DISASTER IMAGES
// ========================================
import cycloneImg from "./assets/cyclone.jpg";
import earthquakeImg from "./assets/earthquake.jpg";
import floodImg from "./assets/flood.jpg";
import fireImg from "./assets/fire.jpg";


// ========================================
// DISASTER DATA
// ========================================
const disasters = [
  {
    id: "cyclone",
    number: "01",
    title: "Cyclone",
    subtitle: "Powerful coastal storms",
    description:
      "Learn how to recognize cyclone warnings, prepare your home and stay safe before, during and after the storm.",
    image: cycloneImg,
    icon: "🌪️",
    severity: "HIGH RISK",
  },
  {
    id: "earthquake",
    number: "02",
    title: "Earthquake",
    subtitle: "Sudden ground movement",
    description:
      "Understand earthquake safety, including what to do during shaking and how to protect yourself from falling objects.",
    image: earthquakeImg,
    icon: "🌎",
    severity: "HIGH RISK",
  },
  {
    id: "flood",
    number: "03",
    title: "Flood",
    subtitle: "Rising and overflowing water",
    description:
      "Discover flood warning signs, evacuation preparation and essential actions that can help keep your family safe.",
    image: floodImg,
    icon: "🌊",
    severity: "MEDIUM RISK",
  },
  {
    id: "fire",
    number: "04",
    title: "Fire",
    subtitle: "Fast-spreading emergencies",
    description:
      "Learn fire prevention, evacuation techniques and the right actions to take when a fire emergency occurs.",
    image: fireImg,
    icon: "🔥",
    severity: "HIGH RISK",
  },
];


function App() {
  return (
    <div className="app">

      {/* ========================================
          NAVBAR
      ======================================== */}
      <header className="navbar">

        <a href="#home" className="logo">
          <span className="logo-mark">
            <span>+</span>
          </span>

          <span className="logo-text">
            Disaster<span>Ready</span>
          </span>
        </a>


        <nav className="nav-menu">
          <a href="#home" className="active">
            Home
          </a>

          <a href="#disasters">
            Disasters
          </a>

          <a href="#prepare">
            Safety Tips
          </a>

          <a href="#emergency">
            Emergency
          </a>
        </nav>


        <div className="nav-actions">

          <a href="#emergency" className="nav-emergency">
            <span className="pulse-dot"></span>
            Emergency
          </a>

          <button className="login-btn">
            Login
          </button>

        </div>

      </header>


      {/* ========================================
          HERO
      ======================================== */}
      <main>

        <section className="hero" id="home">

          <div className="hero-bg"></div>

          <div className="hero-noise"></div>

          <div className="hero-container">

            {/* LEFT CONTENT */}
            <div className="hero-content">

              <div className="eyebrow">
                <span className="eyebrow-line"></span>

                <span>
                  DISASTER AWARENESS PLATFORM
                </span>

                <span className="eyebrow-line"></span>
              </div>


              <h1>
                Prepare today.
                <br />

                <span className="hero-highlight">
                  Protect tomorrow.
                </span>
              </h1>


              <p className="hero-description">
                Knowledge is your first line of defense.
                Learn how to prepare, respond and recover
                when disasters strike.
              </p>


              <div className="hero-buttons">

                <a
                  href="#disasters"
                  className="hero-primary"
                >
                  <span>Explore Disaster Safety</span>
                  <span className="arrow">↗</span>
                </a>


                <a
                  href="#prepare"
                  className="hero-secondary"
                >
                  <span className="play-icon">▶</span>
                  How to prepare
                </a>

              </div>


              {/* HERO TRUST */}
              <div className="hero-trust">

                <div className="trust-avatars">
                  <span>👨</span>
                  <span>👩</span>
                  <span>👨</span>
                  <span>+</span>
                </div>

                <div>
                  <strong>
                    Built for safer communities
                  </strong>

                  <small>
                    Learn. Prepare. Respond.
                  </small>
                </div>

              </div>

            </div>


            {/* RIGHT HERO PANEL */}
            <div className="hero-visual">

              <div className="hero-image-card">

                <img
                  src={floodImg}
                  alt="Disaster preparedness"
                />

                <div className="image-overlay"></div>


                {/* TOP LABEL */}
                <div className="live-label">
                  <span className="live-dot"></span>
                  SAFETY FIRST
                </div>


                {/* FLOATING INFO */}
                <div className="hero-floating-card">

                  <div className="floating-icon">
                    🛡️
                  </div>

                  <div>
                    <small>
                      YOUR SAFETY MATTERS
                    </small>

                    <strong>
                      Stay informed.
                    </strong>
                  </div>

                </div>


                {/* BOTTOM CARD */}
                <div className="hero-location-card">

                  <div className="location-icon">
                    📍
                  </div>

                  <div>
                    <small>
                      EMERGENCY READY
                    </small>

                    <strong>
                      Know what to do.
                    </strong>
                  </div>

                </div>

              </div>


              {/* DECORATIVE NUMBER */}
              <div className="hero-number">
                01
              </div>

            </div>

          </div>


          {/* SCROLL INDICATOR */}
          <div className="scroll-indicator">
            <span></span>
            SCROLL TO EXPLORE
          </div>

        </section>


        {/* ========================================
            QUICK STATS
        ======================================== */}
        <section className="stats-section">

          <div className="stats-container">

            <div className="stats-intro">
              <span>
                WHY PREPARE?
              </span>

              <strong>
                Every second matters.
              </strong>
            </div>


            <div className="stat-item">

              <strong>
                04
              </strong>

              <span>
                Major disaster<br />
                categories
              </span>

            </div>


            <div className="stat-item">

              <strong>
                24<span>/7</span>
              </strong>

              <span>
                Emergency<br />
                awareness
              </span>

            </div>


            <div className="stat-item">

              <strong>
                112
              </strong>

              <span>
                National<br />
                emergency number
              </span>

            </div>

          </div>

        </section>


        {/* ========================================
            DISASTERS
        ======================================== */}
        <section
          className="disasters-section"
          id="disasters"
        >

          <div className="section-top">

            <div>

              <div className="section-label">
                <span>01</span>
                KNOW THE THREAT
              </div>

              <h2>
                Understand
                <br />
                the <em>unpredictable.</em>
              </h2>

            </div>


            <div className="section-description">

              <p>
                Every disaster is different. Understanding
                the risks in advance gives you the power to
                respond quickly and make safer decisions.
              </p>

              <a href="#prepare">
                Learn about preparedness
                <span>↗</span>
              </a>

            </div>

          </div>


          {/* DISASTER CARDS */}
          <div className="disaster-grid">

            {disasters.map((disaster) => (

              <article
                className="disaster-card"
                key={disaster.id}
              >

                <div className="card-image">

                  <img
                    src={disaster.image}
                    alt={disaster.title}
                  />

                  <div className="card-image-overlay"></div>


                  <div className="card-number">
                    {disaster.number}
                  </div>


                  <div className="risk-badge">
                    <span></span>
                    {disaster.severity}
                  </div>

                </div>


                <div className="card-content">

                  <div className="card-heading">

                    <div className="card-icon">
                      {disaster.icon}
                    </div>

                    <div>
                      <h3>
                        {disaster.title}
                      </h3>

                      <span>
                        {disaster.subtitle}
                      </span>
                    </div>

                  </div>


                  <p>
                    {disaster.description}
                  </p>


                  <button className="learn-more">

                    <span>
                      Explore safety guide
                    </span>

                    <span className="learn-arrow">
                      ↗
                    </span>

                  </button>

                </div>

              </article>

            ))}

          </div>

        </section>


        {/* ========================================
            PREPARE SECTION
        ======================================== */}
        <section
          className="prepare-section"
          id="prepare"
        >

          <div className="prepare-background-number">
            02
          </div>


          <div className="prepare-container">

            {/* LEFT */}
            <div className="prepare-left">

              <div className="section-label light">
                <span>02</span>
                PREPARE BEFORE IT HAPPENS
              </div>


              <h2>
                Preparation
                <br />
                <em>changes everything.</em>
              </h2>


              <p>
                A few simple preparations today can make
                an enormous difference when an emergency
                happens tomorrow.
              </p>


              <a
                href="#emergency"
                className="prepare-btn"
              >
                Build your emergency plan
                <span>↗</span>
              </a>

            </div>


            {/* RIGHT CHECKLIST */}
            <div className="checklist-card">

              <div className="checklist-header">

                <div>
                  <span>
                    YOUR PREPAREDNESS
                  </span>

                  <h3>
                    Essential checklist
                  </h3>
                </div>

                <div className="checklist-progress">
                  <strong>
                    04
                  </strong>

                  <small>
                    STEPS
                  </small>
                </div>

              </div>


              <div className="checklist">

                <div className="check-item">

                  <span className="check-number">
                    01
                  </span>

                  <div>
                    <strong>
                      Emergency contacts
                    </strong>

                    <small>
                      Save important numbers
                    </small>
                  </div>

                  <span className="check">
                    ✓
                  </span>

                </div>


                <div className="check-item">

                  <span className="check-number">
                    02
                  </span>

                  <div>
                    <strong>
                      Emergency kit
                    </strong>

                    <small>
                      Keep essential supplies ready
                    </small>
                  </div>

                  <span className="check">
                    ✓
                  </span>

                </div>


                <div className="check-item">

                  <span className="check-number">
                    03
                  </span>

                  <div>
                    <strong>
                      Evacuation plan
                    </strong>

                    <small>
                      Know your safest route
                    </small>
                  </div>

                  <span className="check">
                    ✓
                  </span>

                </div>


                <div className="check-item">

                  <span className="check-number">
                    04
                  </span>

                  <div>
                    <strong>
                      Stay informed
                    </strong>

                    <small>
                      Follow official warnings
                    </small>
                  </div>

                  <span className="check">
                    ✓
                  </span>

                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ========================================
            EMERGENCY
        ======================================== */}
        <section
          className="emergency-section"
          id="emergency"
        >

          <div className="emergency-glow"></div>


          <div className="emergency-container">

            <div className="emergency-content">

              <div className="section-label emergency-label">
                <span>03</span>
                EMERGENCY INFORMATION
              </div>


              <h2>
                When every
                <br />
                second <em>counts.</em>
              </h2>


              <p>
                Keep critical emergency information
                accessible. In an emergency, knowing
                who to call and what to do can save lives.
              </p>


              <div className="emergency-actions">

                <button className="emergency-main-btn">
                  <span className="emergency-btn-icon">
                    🚨
                  </span>

                  <span>
                    View Emergency Guide
                  </span>

                  <span>
                    ↗
                  </span>
                </button>

              </div>

            </div>


            {/* 112 CARD */}
            <div className="emergency-number-card">

              <div className="number-card-top">

                <span className="number-status">
                  <span></span>
                  NATIONAL EMERGENCY
                </span>

                <span className="number-country">
                  INDIA
                </span>

              </div>


              <div className="number-display">
                112
              </div>


              <div className="number-bottom">

                <div>
                  <strong>
                    One number.
                  </strong>

                  <span>
                    Multiple emergency services.
                  </span>
                </div>

                <span className="call-icon">
                  ☎
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* ========================================
            FINAL CTA
        ======================================== */}
        <section className="final-cta">

          <div className="final-cta-content">

            <span className="final-icon">
              ✦
            </span>

            <p>
              KNOWLEDGE SAVES LIVES
            </p>

            <h2>
              Ready starts
              <br />
              <em>with you.</em>
            </h2>

            <a href="#disasters">
              Start learning
              <span>↗</span>
            </a>

          </div>

        </section>

      </main>


      {/* ========================================
          FOOTER
      ======================================== */}
      <footer className="footer">

        <div className="footer-top">

          <div className="footer-brand">

            <a href="#home" className="logo footer-logo">

              <span className="logo-mark">
                <span>+</span>
              </span>

              <span className="logo-text">
                Disaster<span>Ready</span>
              </span>

            </a>

            <p>
              Building safer communities through
              disaster awareness and preparedness.
            </p>

          </div>


          <div className="footer-links">

            <div>
              <span>EXPLORE</span>

              <a href="#home">Home</a>
              <a href="#disasters">Disasters</a>
              <a href="#prepare">Safety Tips</a>
              <a href="#emergency">Emergency</a>
            </div>


            <div>
              <span>LEARN</span>

              <a href="#disasters">Cyclone</a>
              <a href="#disasters">Earthquake</a>
              <a href="#disasters">Flood</a>
              <a href="#disasters">Fire</a>
            </div>


            <div>
              <span>CONTACT</span>

              <a href="#emergency">
                Emergency Help
              </a>

              <a href="#prepare">
                Preparedness
              </a>

              <a href="#home">
                About DisasterReady
              </a>
            </div>

          </div>

        </div>


        <div className="footer-bottom">

          <span>
            © 2026 DisasterReady
          </span>

          <span>
            BE PREPARED. STAY SAFE.
          </span>

          <span>
            Made for safer communities.
          </span>

        </div>

      </footer>

    </div>
  );
}


export default App;
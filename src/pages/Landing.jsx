import { Link } from "react-router-dom";

import {
  FaGithub,
  FaLinkedin,
  FaBriefcase,
  FaCode,
  FaArrowRight,
  FaCheck,
  FaFire,
  FaRocket,
  FaMoon,
  FaSun,
} from "react-icons/fa6";

import { useTheme } from "../context/ThemeContext";

import "./Landing.css";

const Landing = () => {
  const { dark, toggleTheme } = useTheme();

  return (
    <div className="landing-wrapper">
    <div className="landing-page">
      {/* ================= HEADER ================= */}

      <header className="landing-header">
        <Link to="/" className="landing-logo">
          <span className="logo-mark">A</span>

          <span>ABTalks</span>
        </Link>

        <div className="header-actions">
          <button
            type="button"
            className="landing-theme-button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={dark ? "Light mode" : "Dark mode"}
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          <Link to="/login" className="login-button">
            Login
          </Link>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}

      <main>
        {/* ================= HERO ================= */}

        <section className="hero-section">
          <div className="hero-badge">
            <span className="badge-dot" />
            60-Day Coding Challenge
          </div>

          <h1>
            Build Every Day.
            <br />

            <span>Become Recruiter Ready.</span>
          </h1>

          <p className="hero-description">
            Join India's most consistent coding challenge. Build projects,
            maintain your GitHub streak, share your progress on LinkedIn and
            create a portfolio recruiters notice.
          </p>

          <div className="hero-buttons">
            <Link to="/login" className="primary-button">
              Start Challenge
              <FaArrowRight />
            </Link>

            <Link to="/dashboard" className="secondary-button">
              View Dashboard
            </Link>
          </div>

          {/* HERO STATS */}

          <div className="hero-stats">
            <div>
              <strong>60</strong>
              <span>Challenge Days</span>
            </div>

            <div className="hero-stat-divider" />

            <div>
              <strong>500+</strong>
              <span>Projects Built</span>
            </div>

            <div className="hero-stat-divider" />

            <div>
              <strong>10K+</strong>
              <span>GitHub Commits</span>
            </div>
          </div>
        </section>

        {/* ================= PROGRESS ================= */}

        <section className="progress-preview">
          <div className="progress-card">
            <div className="preview-top">
              <div>
                <span className="small-label">YOUR PROGRESS</span>

                <h2>Keep building.</h2>
              </div>

              <div className="progress-circle">
                <span>39%</span>
              </div>
            </div>

            <div className="preview-progress">
              <div className="preview-progress-fill" style={{ width: "39%" }} />
            </div>

            <div className="preview-footer">
              <span>🔥 12 Day Streak</span>

              <span>📅 21 Days Completed</span>
            </div>
          </div>
        </section>

        {/* ================= WHY JOIN ================= */}

        <section className="content-section">
          <div className="section-heading">
            <span>WHY ABTALKS</span>

            <h2>Turn consistency into opportunity.</h2>

            <p>
              Build proof of work that makes your profile stand out from the
              crowd.
            </p>
          </div>

          <div className="feature-grid">
            {/* GITHUB */}

            <div className="feature-card">
              <div className="feature-icon github-icon">
                <FaGithub />
              </div>

              <h3>Daily GitHub Commits</h3>

              <p>
                Build a public coding history recruiters love.
              </p>

              <div className="feature-check">
                <FaCheck />
                <span>Consistent contribution history</span>
              </div>
            </div>

            {/* LINKEDIN */}

            <div className="feature-card">
              <div className="feature-icon linkedin-icon">
                <FaLinkedin />
              </div>

              <h3>LinkedIn Visibility</h3>

              <p>
                Share your learning journey every day.
              </p>

              <div className="feature-check">
                <FaCheck />
                <span>Build your professional presence</span>
              </div>
            </div>

            {/* RECRUITER */}

            <div className="feature-card">
              <div className="feature-icon recruiter-icon">
                <FaBriefcase />
              </div>

              <h3>Recruiter Ready</h3>

              <p>
                Build an impressive portfolio in just 60 days.
              </p>

              <div className="feature-check">
                <FaCheck />
                <span>Real projects and proof of work</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= HOW IT WORKS ================= */}

        <section className="how-section">
          <div className="section-heading">
            <span>HOW IT WORKS</span>

            <h2>Simple enough to do every day.</h2>
          </div>

          <div className="steps-container">
            {/* STEP 1 */}

            <div className="step-card">
              <div className="step-number">01</div>

              <div className="step-icon">
                <FaCode />
              </div>

              <h3>Build</h3>

              <p>Complete today's coding challenge.</p>
            </div>

            <div className="step-line" />

            {/* STEP 2 */}

            <div className="step-card">
              <div className="step-number">02</div>

              <div className="step-icon">
                <FaGithub />
              </div>

              <h3>Commit</h3>

              <p>Push your work to GitHub.</p>
            </div>

            <div className="step-line" />

            {/* STEP 3 */}

            <div className="step-card">
              <div className="step-number">03</div>

              <div className="step-icon">
                <FaLinkedin />
              </div>

              <h3>Share</h3>

              <p>Post your progress on LinkedIn.</p>
            </div>

            <div className="step-line" />

            {/* STEP 4 */}

            <div className="step-card">
              <div className="step-number">04</div>

              <div className="step-icon">
                <FaFire />
              </div>

              <h3>Repeat</h3>

              <p>Keep your streak alive for 60 days.</p>
            </div>
          </div>
        </section>

        {/* ================= CHALLENGE STATS ================= */}

        <section className="stats-section">
          <div className="stats-content">
            <span className="stats-label">CHALLENGE STATS</span>

            <h2>
              60 days.
              <br />
              One stronger you.
            </h2>

            <p>
              Small daily actions compound into an impressive portfolio and
              stronger professional presence.
            </p>

            <Link to="/login" className="stats-button">
              Start Building
              <FaArrowRight />
            </Link>
          </div>

          <div className="stats-grid">
            <div className="big-stat">
              <strong>60</strong>
              <span>Challenge Days</span>
            </div>

            <div className="big-stat">
              <strong>500+</strong>
              <span>Projects Built</span>
            </div>

            <div className="big-stat">
              <strong>10K+</strong>
              <span>GitHub Commits</span>
            </div>

            <div className="big-stat">
              <strong>5K+</strong>
              <span>LinkedIn Posts</span>
            </div>
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}

        <section className="final-cta">
          <div className="cta-icon">
            <FaRocket />
          </div>

          <h2>Your 60-day journey starts today.</h2>

          <p>
            Stop waiting for motivation. Start building your proof of work.
          </p>

          <Link to="/login" className="cta-button">
            Start the Challenge
            <FaArrowRight />
          </Link>
        </section>
      </main>

      {/* ================= FOOTER ================= */}

      <footer className="landing-footer">
        <div className="landing-logo footer-logo">
          <span className="logo-mark">A</span>

          <span>ABTalks</span>
        </div>

        <p>Build every day. Become recruiter ready.</p>

        <span>© 2026 ABTalks</span>
      </footer>
    </div>
    </div>
  );
};

export default Landing;

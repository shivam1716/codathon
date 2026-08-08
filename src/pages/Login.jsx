import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaEye,
  FaEyeSlash,
  FaLock,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa6";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = {
        email: email.trim(),
        name: email
          .split("@")[0]
          .replace(/[._-]/g, " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase()),
        loggedIn: true,
      };

      if (rememberMe) {
        localStorage.setItem("abtalksUser", JSON.stringify(user));
      } else {
        sessionStorage.setItem("abtalksUser", JSON.stringify(user));
      }

      navigate("/dashboard", { replace: true });
    }, 700);
  };

  const handleDemoLogin = () => {
    setEmail("student@abtalks.com");
    setPassword("123456");
    setError("");
  };

  return (
    <div className="login-page">
      {/* BACK TO HOME */}

      <Link to="/" className="login-back">
        <FaArrowLeft />
        <span>Back to home</span>
      </Link>

      {/* LOGIN CARD */}

      <main className="login-container">
        <div className="login-card">
          {/* LOGO */}

          <Link to="/" className="login-logo">
            <span className="login-logo-mark">A</span>

            <span>ABTalks</span>
          </Link>

          {/* HEADING */}

          <div className="login-heading">
            <h1>Welcome back 👋</h1>

            <p>
              Continue your 60-day journey and keep building every day.
            </p>
          </div>

          {/* ERROR */}

          {error && (
            <div className="login-error" role="alert">
              {error}
            </div>
          )}

          {/* FORM */}

          <form onSubmit={handleSubmit} className="login-form">
            {/* EMAIL */}

            <div className="form-group">
              <label htmlFor="email">Email address</label>

              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </div>
            </div>

            {/* PASSWORD */}

            <div className="form-group">
              <div className="password-label-row">
                <label htmlFor="password">Password</label>

                <button
                  type="button"
                  className="forgot-button"
                  onClick={() => {
                    setError(
                      "Password reset is not connected to a backend yet."
                    );
                  }}
                >
                  Forgot password?
                </button>
              </div>

              <div className="input-wrapper">
                <FaLock className="input-icon" />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* REMEMBER */}

            <div className="login-options">
              <label className="remember-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) =>
                    setRememberMe(event.target.checked)
                  }
                />

                <span>Remember me</span>
              </label>
            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="login-spinner" />
                  Signing in...
                </>
              ) : (
                <>
                  Login
                  <FaArrowRight />
                </>
              )}
            </button>
          </form>

          {/* DEMO LOGIN */}

          <button
            type="button"
            className="demo-login-button"
            onClick={handleDemoLogin}
          >
            Use Demo Account
          </button>

          <div className="demo-info">
            <strong>Demo account</strong>

            <span>student@abtalks.com</span>

            <span>Password: 123456</span>
          </div>

          {/* FOOTER */}

          <p className="login-footer">
            Don't have an account?{" "}
            <Link to="/login">Start your challenge</Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Login;
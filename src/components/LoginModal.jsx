import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaTimes,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

const LoginModal = ({ onClose }) => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [remember, setRemember] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    if (!validateEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must contain at least 6 characters."
      );
      return;
    }

    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("loggedIn", "true");

      if (remember) {
        localStorage.setItem(
          "studentEmail",
          email
        );
      }

      setLoading(false);

      onClose();

      navigate("/dashboard");

    }, 1200);
  };

  const continueAsGuest = () => {
    localStorage.setItem("loggedIn", "true");

    localStorage.setItem(
      "studentEmail",
      "Guest"
    );

    onClose();

    navigate("/dashboard");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-5">

      <motion.div
        initial={{
          scale: .8,
          opacity: 0
        }}
        animate={{
          scale: 1,
          opacity: 1
        }}
        className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl"
      >

        <div className="flex justify-between items-center">

          <h2 className="text-2xl font-bold">
            Welcome Back 👋
          </h2>

          <button onClick={onClose}>
            <FaTimes />
          </button>

        </div>

        <p className="text-gray-500 mt-2">
          Login to continue your challenge.
        </p>

        <form
          onSubmit={handleLogin}
          className="space-y-4 mt-6"
        >

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="w-full rounded-xl border p-3 focus:border-indigo-600 outline-none"
          />

          <div className="relative">

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="w-full rounded-xl border p-3 pr-12 focus:border-indigo-600 outline-none"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-4"
            >

              {
                showPassword
                ?
                <FaEyeSlash/>
                :
                <FaEye/>
              }

            </button>

          </div>

          <div className="flex justify-between items-center text-sm">

            <label className="flex gap-2">

              <input
                type="checkbox"
                checked={remember}
                onChange={() =>
                  setRemember(!remember)
                }
              />

              Remember Me

            </label>

            <button
              type="button"
              className="text-indigo-600"
              onClick={() =>
                alert(
                  "Password reset feature coming soon!"
                )
              }
            >
              Forgot Password?
            </button>

          </div>

          {error && (

            <div className="rounded-xl bg-red-100 p-3 text-red-600">
              {error}
            </div>

          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-indigo-600 py-3 text-white font-bold"
          >

            {
              loading
              ?
              "Logging in..."
              :
              "Login"
            }

          </button>

        </form>

        <button
          onClick={continueAsGuest}
          className="mt-4 w-full rounded-xl border border-indigo-600 py-3 text-indigo-600 font-semibold"
        >
          Continue as Guest
        </button>

      </motion.div>
    </div>
  );
};

export default LoginModal;
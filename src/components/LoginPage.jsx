import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import VanillaTilt from "vanilla-tilt";
import { gsap } from "gsap";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "mdb-ui-kit/css/mdb.min.css";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, signInWithGoogle } from "../firebase";
import "./LoginPage.css";

export default function LoginPage() {
  const [showPwd, setShowPwd] = useState(false);
  const navigate = useNavigate();

  /* ───── Animations & Tilt ───── */
  useEffect(() => {
    AOS.init({ once: true, offset: 120 });
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 10,
      speed: 500,
      scale: 1.02
    });
    gsap.from("#loginCard", {
      y: 60,
      opacity: 0,
      scale: 0.96,
      duration: 1,
      ease: "power3.out"
    });
  }, []);

  /* ───── Handlers ───── */
  async function handleLogin() {
    const email = document.getElementById("loginEmail").value.trim();
    const pass  = document.getElementById("loginPass").value;

    if (!email || !pass) return alert("Please fill both fields");
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      navigate("/home");              // ⬅ go to Home page
    } catch (e) {
      alert(e.message);
    }
  }

  async function handleGoogleLogin() {
    try {
      await signInWithGoogle();
      navigate("/home");              // ⬅ go to Home page
    } catch (e) {
      alert(e.message);
    }
  }

  /* ───── JSX ───── */
  return (
    <div className="auth-page-wrapper">
      <div className="container-fluid h-100">
        <div className="row g-0 h-100">
          {/* HERO */}
          <div className="col-lg-7 d-none d-lg-block p-0">
            <div className="hero-container">
              <div className="hero-image" />
              <div className="hero-overlay" />
              <div className="blob blob-1" /><div className="blob blob-2" /><div className="blob blob-3" />
              <div className="hero-caption position-absolute top-50 start-50 translate-middle text-center text-white px-4">
                <h1 className="display-4 fw-bold">Recipe Radar</h1>
                <p className="lead">Cook delicious meals from around the world.</p>
              </div>
            </div>
          </div>

          {/* LOGIN CARD */}
          <div className="col-12 col-lg-5 auth-card-wrapper">
            <div className="card-shell" data-tilt>
              <div id="loginCard" className="glass-card">
                <h3 className="text-center mb-4">
                  <i className="fa-solid fa-bowl-food me-2" />
                  Welcome Back
                </h3>

                <div className="form-outline">
                  <i className="fa-solid fa-envelope input-icon" />
                  <input id="loginEmail" type="email" className="form-control" placeholder=" " required />
                  <label className="form-label" htmlFor="loginEmail">Email</label>
                </div>

                <div className="form-outline position-relative">
                  <i className="fa-solid fa-lock input-icon" />
                  <input
                    id="loginPass"
                    type={showPwd ? "text" : "password"}
                    className="form-control"
                    placeholder=" "
                    required
                  />
                  <label className="form-label" htmlFor="loginPass">Password</label>

                  {/* Eye toggle */}
                  <span
                    className={`fa-solid ${showPwd ? "fa-eye" : "fa-eye-slash"} toggle-eye`}
                    onClick={() => setShowPwd(!showPwd)}
                  />
                </div>

                <button className="btn btn-accent w-100 mb-3" onClick={handleLogin}>
                  Login
                </button>

                <p className="text-center my-2">or</p>

                {/* Google button */}
                <button
                  className="btn-google w-100 mb-3"
                  onClick={handleGoogleLogin}
                  data-mdb-ripple="true"
                  data-mdb-ripple-color="light"
                >
                  <img className="google-icon" src="/google.jpg" alt="G" />
                  <span className="google-btn-text">Continue with Google</span>
                </button>

                <p className="text-center mb-1">
                  New here?{" "}
                  <Link to="/register" className="fw-semibold text-decoration-none">
                    Create an account
                  </Link>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

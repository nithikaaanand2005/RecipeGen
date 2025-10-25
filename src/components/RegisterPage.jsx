import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";
import VanillaTilt from "vanilla-tilt";
import { gsap } from "gsap";

import "animate.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "mdb-ui-kit/css/mdb.min.css";

import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth, signInWithGoogle } from "../firebase";   // keep
import "./LoginPage.css";            // now same folder → single dot

export default function RegisterPage() {
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ once: true, offset: 120 });
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 10,
      speed: 500,
      scale: 1.02,
    });
    gsap.from("#registerCard", {
      y: 60,
      opacity: 0,
      scale: 0.96,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  async function handleRegister() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const pass = document.getElementById("regPwd").value;
    const pass2 = document.getElementById("regPwd2").value;

    if (!name || !email || !pass) return alert("Complete all fields");
    if (pass !== pass2) return alert("Passwords do not match");

    try {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });
      navigate("/");
    } catch (e) {
      alert(e.message);
    }
  }

  async function handleGoogle() {
    try {
      await signInWithGoogle();
      navigate("/");
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <div className="login-page-wrapper">
      <div className="container-fluid h-100">
        <div className="row g-0 h-100">
          {/* HERO */}
          <div className="col-lg-7 d-none d-lg-block p-0">
            <div className="hero-container">
              <div className="hero-image" />
              <div className="hero-overlay" />
              <div className="blob blob-1" />
              <div className="blob blob-2" />
              <div className="blob blob-3" />
              <div className="hero-caption position-absolute top-50 start-50 translate-middle text-center text-white px-4">
                <h1 className="display-4 fw-bold">Join Recipe Radar</h1>
                <p className="lead">Taste the world from home.</p>
              </div>
            </div>
          </div>

          {/* REGISTER CARD */}
          <div className="col-12 col-lg-5 auth-card-wrapper">
            <div className="card-shell" data-tilt>
              <div id="registerCard" className="glass-card">
                <h3 className="text-center mb-4">
                  <i className="fa-solid fa-user-plus me-2" />
                  Create Account
                </h3>

                <div className="form-outline">
                  <i className="fa-solid fa-user input-icon" />
                  <input
                    id="name"
                    type="text"
                    className="form-control"
                    placeholder=" "
                    required
                  />
                  <label className="form-label" htmlFor="name">
                    Full name
                  </label>
                </div>

                <div className="form-outline">
                  <i className="fa-solid fa-envelope input-icon" />
                  <input
                    id="regEmail"
                    type="email"
                    className="form-control"
                    placeholder=" "
                    required
                  />
                  <label className="form-label" htmlFor="regEmail">
                    Email
                  </label>
                </div>

                <div className="form-outline position-relative">
                  <i className="fa-solid fa-lock input-icon" />
                  <input
                    id="regPwd"
                    type={showPwd ? "text" : "password"}
                    className="form-control"
                    placeholder=" "
                    required
                  />
                  <label className="form-label" htmlFor="regPwd">
                    Password
                  </label>
                  <span
                    className={`fa-solid ${
                      showPwd ? "fa-eye" : "fa-eye-slash"
                    } toggle-eye`}
                    onClick={() => setShowPwd(!showPwd)}
                  />
                </div>

                <div className="form-outline position-relative">
                  <i className="fa-solid fa-lock input-icon" />
                  <input
                    id="regPwd2"
                    type={showConfirmPwd ? "text" : "password"}
                    className="form-control"
                    placeholder=" "
                    required
                  />
                  <label className="form-label" htmlFor="regPwd2">
                    Confirm password
                  </label>
                  <span
                    className={`fa-solid ${
                      showConfirmPwd ? "fa-eye" : "fa-eye-slash"
                    } toggle-eye`}
                    onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                  />
                </div>

                <button
                  className="btn btn-accent w-100 mb-3"
                  onClick={handleRegister}
                >
                  Register with Email
                </button>

                <p className="text-center my-2">or</p>

                <button
                  className="btn-google w-100 mb-3"
                  onClick={handleGoogle}
                  data-mdb-ripple="true"
                  data-mdb-ripple-color="light"
                >
                  <img className="google-icon" src="/google.jpg" alt="G" />
                  <span className="google-btn-text">Continue with Google</span>
                </button>

                <p className="text-center">
                  Already have an account?{" "}
                  <Link to="/" className="fw-semibold text-decoration-none">
                    Sign in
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

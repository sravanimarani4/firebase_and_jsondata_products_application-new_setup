import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth, db } from "../../firebase";
import { setDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "./Registration.css";
import Navbar from "../Navbar/Navbar";

function Registration() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Password validation
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fix the errors in the form", {
        position: "top-center",
      });
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;
      if (user) {
        await setDoc(doc(db, "user", user.uid), {
          email: user.email,
        });
      }
      toast.success("User Registered Successfully!", {
        position: "top-center",
      });
      // navigate("/products");
    } catch (error) {
      let errorMessage = "Registration failed. Please try again.";

      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Email already in use. Please login!";
        setTimeout(() => navigate("/login"), 2000);
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password should be at least 6 characters";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "Invalid email address";
      } else if (error.code === "auth/operation-not-allowed") {
        errorMessage = "Operation not allowed. Please contact support.";
      }

      toast.error(errorMessage, { position: "top-center" });
    }
  };

  return (
    <div className="Registration-container">
      <div className="Registration-box">
        <Navbar />
        <form onSubmit={handleSignUp}>
          <div className="mb-3">
            <label>Email address</label>
            <input
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: "" }));
                }
              }}
              placeholder="Enter your email"
              required
            />
            {errors.email && (
              <div
                className="invalid-feedback"
                style={{
                  display: "block",
                  color: "#dc3545",
                  fontSize: "0.875rem",
                  marginTop: "5px",
                }}
              >
                {errors.email}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: "" }));
                }
              }}
              placeholder="Enter your password (min 6 characters)"
              required
              minLength={6}
            />
            {errors.password && (
              <div
                className="invalid-feedback"
                style={{
                  display: "block",
                  color: "#dc3545",
                  fontSize: "0.875rem",
                  marginTop: "5px",
                }}
              >
                {errors.password}
              </div>
            )}
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary">
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registration;

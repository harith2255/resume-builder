import React, { useContext, useState } from "react";
import { authStyles as styles } from "../assets/dummystyle";
import { userContext } from "../context/userContext";
import { useNavigate } from "react-router-dom";
import { validateEmail } from "../utils/helper";
import { Input } from "./Inputs";
import { API_PATH } from "../utils/apiPaths";
import axiosInstance from "../utils/axiosInstance";
const SignUp = ({ setCurrentPage }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { updateUser } = useContext(userContext);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    // Client-side validations
    if (!fullName) {
      setError("Please enter your full name");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }
    if (!password) {
      setError("Please enter a password");
      return;
    }

    setError("");

    try {
      const response = await axiosInstance.post(API_PATH.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
      });

      // Ensure response and data exist
      if (!response?.data) {
        setError("Unexpected server response. Please try again.");
        return;
      }

      const { token } = response.data;
      if (token) {
        localStorage.setItem("accessToken", token);
        updateUser(response.data);
        navigate("/dashboard");
      } else {
        setError("No token received. Please try again.");
      }
    } catch (err) {
      console.error("Sign up failed:", err);

      // Handle different error cases
      if (err?.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err?.message?.includes("Network Error")) {
        setError(
          "Unable to connect to the server. Please check your internet."
        );
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className={styles.signupContainer}>
      <div className={styles.headerWrapper}>
        <h3 className={styles.signupTitle}>Create An Account</h3>
        <p className={styles.signupSubtitle}>
          Join thousands of professional today
        </p>
      </div>
      {/* form */}
      <form onSubmit={handleSignUp} className={styles.signupForm}>
        <Input
          value={fullName}
          onChange={({ target }) => setFullName(target.value)}
          label="Full Name"
          placeholder="John Doe"
          type="text"
        />

        <Input
          value={email}
          onChange={({ target }) => setEmail(target.value)}
          label="Email"
          placeholder="john@example.com"
          type="email"
        />

        <Input
          value={password}
          onChange={({ target }) => setPassword(target.value)}
          label="Password"
          placeholder="**********"
          type="password"
        />
        {error && <div className={styles.errorMessage}>{error}</div>}
        <button className={styles.signupSubmit}>Create Account</button>

        {/* footer */}
        <p className={styles.switchText}>
          Already have an account?{""}
          <button
            onClick={() => setCurrentPage("login")}
            type="button"
            className={styles.signupSwitchButton}
          >
            Sign In
          </button>
        </p>
      </form>
    </div>
  );
};
export default SignUp;

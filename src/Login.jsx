import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  // Managing login form inputs
  let { register, handleSubmit, reset } = useForm();

  // Used to navigate between pages
  let navigate = useNavigate();

  // Function to check login details
  let loginLogics = (loginData) => {

    // Getting registered users from localStorage
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Checking email and password
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    // If login details are correct
    if (validUser) {

      // Saving logged-in user details
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      // Moving to Veg page
      navigate("/veg");

      // Refreshing website to update login status
      window.location.reload();

    } else {

      // Showing error message
      alert("Invalid email or password. Please try again.");
      reset();
    }
  };

  return (

    // Main container for login page
    <div style={{
      minHeight: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#fff7ed",
      padding: "20px"
    }}>

      {/* Login card */}
      <div style={{
        width: "350px",
        padding: "30px",
        background: "white",
        borderRadius: "15px",
        boxShadow: "0 4px 15px #ccc",
        textAlign: "center"
      }}>

        {/* Website welcome message */}
        <h2 style={{ color: "#e65c00" }}>
          🍽️ Welcome Back!
        </h2>

        <p style={{ color: "#666" }}>
          Login to your FoodieChange account
        </p>

        {/* Login form */}
        <form onSubmit={handleSubmit(loginLogics)}>

          {/* Email input field */}
          <input
            type="email"
            placeholder="Enter Email Address"
            {...register("email", { required: true })}
            style={inputStyle}
          />

          {/* Password input field */}
          <input
            type="password"
            placeholder="Enter Password"
            {...register("password", { required: true })}
            style={inputStyle}
          />

          {/* Login submit button */}
          <button type="submit" style={buttonStyle}>
            Login
          </button>

        </form>

        {/* Link for new users to open Sign Up page */}
        <p style={{ marginTop: "20px", color: "#555" }}>
          New user?{" "}
          <Link
            to="/register"
            style={{ color: "#e65c00", fontWeight: "bold" }}
          >
            Sign Up here
          </Link>
        </p>

      </div>
    </div>
  );
}

// Common styling for input fields
const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "7px"
};

// Styling for Login button
const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#e65c00",
  color: "white",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer",
  fontSize: "16px"
};

// Exporting Login component
export default Login;
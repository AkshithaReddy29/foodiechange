import React, { useState } from "react";
import { useForm } from "react-hook-form";

function Register() {

  const { register, handleSubmit, reset } = useForm();
  const [showForm, setShowForm] = useState(false);

  let registerLogics = (userdata) => {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push(userdata);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    reset();
    setShowForm(false);
  };

  return (
    <div style={{
      minHeight: "80vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#fff7ed"
    }}>

      <div style={{
        width: "350px",
        padding: "30px",
        background: "white",
        borderRadius: "15px",
        boxShadow: "0 4px 15px #ccc",
        textAlign: "center"
      }}>

        <h2 style={{ color: "#e65c00" }}>
          🍽️ Welcome to FoodieChange!
        </h2>

        {!showForm ? (
          <>
            <p>Are you a new user? Sign Up here!</p>

            <button
              onClick={() => setShowForm(true)}
              style={{
                background: "#e65c00",
                color: "white",
                padding: "12px 30px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Sign Up
            </button>
          </>
        ) : (
          <>
            <h3>Create Your Account</h3>

            <form onSubmit={handleSubmit(registerLogics)}>

              <input
                type="text"
                placeholder="Enter User name"
                {...register("name", { required: true })}
                style={inputStyle}
              />

              <input
                type="password"
                placeholder="Enter Password"
                {...register("password", { required: true })}
                style={inputStyle}
              />

              <input
                type="email"
                placeholder="Enter Email Address"
                {...register("email", { required: true })}
                style={inputStyle}
              />

              <input
                type="number"
                placeholder="Phone Number"
                {...register("phone", { required: true })}
                style={inputStyle}
              />

              <button type="submit" style={buttonStyle}>
                Create Account
              </button>

            </form>
          </>
        )}

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "7px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  background: "#e65c00",
  color: "white",
  border: "none",
  borderRadius: "7px",
  cursor: "pointer"
};

export default Register;
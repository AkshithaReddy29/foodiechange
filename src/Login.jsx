
// Importing React to create the Login component
import React from "react";

// Importing useForm to manage form inputs and form submission
import { useForm } from "react-hook-form";

// Importing useNavigate to navigate between website pages
import { useNavigate } from "react-router-dom";

// Login component handles user login functionality
function Login() {

  // useForm provides methods to register inputs, submit the form and reset form fields
  let { register, handleSubmit, reset } = useForm();

  // useNavigate is used to navigate to another page after successful login
  let navigate = useNavigate();

  // loginLogics function handles the login process
  // loginData contains the email and password entered by the user
  let loginLogics = (loginData) => {

    // Retrieves registered user details from localStorage
    // If no users are available, an empty array is assigned
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check the login data present in registered users or not
    // find() searches for a user whose email and password match the entered details
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    // Checks whether the entered login details are correct
    if (validUser) {

      // Stores the logged-in user's details in localStorage
      // JSON.stringify converts the user object into a JSON string
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));

      // Navigates the user to the Veg page after successful login
      navigate("/veg");

      // Refresh page
      // Reloads the website to update the login status
      window.location.reload();
    } else {

      // Displays an alert message when login details are incorrect
      alert("login Faillllll Please wake up check code");
    }
  };

  // return() displays the Login form in the browser
  return (
    <>
      {/* Form submission is handled using handleSubmit from react-hook-form */}
      <form onSubmit={handleSubmit(loginLogics)}>

        {/* Email input field */}
        {/* register connects the input field with react-hook-form */}
        {/* required: true makes the email field mandatory */}
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        {/* Password input field */}
        {/* register connects the password field with react-hook-form */}
        {/* required: true makes the password field mandatory */}
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        {/* Submit button executes the login form submission */}
        <button type="submit">Login</button>
      </form>
    </>
  );
}

// Exporting Login component so it can be imported and used in App.jsx
export default Login;
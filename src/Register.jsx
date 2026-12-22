import React from 'react' // Imports the React library.

import { useForm } from "react-hook-form"; // Imports useForm to manage form data and validation.

function Register() { // Defines the Register component.
  // Destructures register, handleSubmit and reset functions from useForm.
  const { register, handleSubmit, reset } = useForm();

  // Function that handles the registration process.
  let registerLogics = (userdata) => {
    // Gets the existing users from local storage. If no users exist, creates an empty array.
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Adds the new user's details to the existing users array.
    users.push(userdata);

    // Saves the updated users array in local storage as a JSON string.
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!"); // Displays a registration success message.
    reset(); // Clears all the form fields after successful registration.
  };
  
       return (
    <>
      {/* Form that collects the user's registration details. */}
      <form onSubmit={handleSubmit(registerLogics)}>
        {/* Input field for the user's name. */}
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })} // Registers the name field and makes it required.
        />
        <br></br>

        {/* Input field for the user's password. */}
        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })} // Registers the password field and makes it required.
        />
        <br></br>

        {/* Input field for the user's email address. */}
        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })} // Registers the email field and makes it required.
        />
        <br></br>

        {/* Input field for the user's phone number. */}
        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })} // Registers the phone field and makes it required.
        />
        <br></br>

        {/* Button that submits the registration form. */}
        <button type="submit"> Register </button>
      </form>
    </>
  );


}

// Exports the Register component so it can be used in other files.
export default Register;

<<<<<<< HEAD
// Importing CSS file to apply styling to the App component
import "./App.css";

// Importing required components from React Router
// BrowserRouter: Enables navigation between different pages without refreshing
// NavLink: Creates navigation links and automatically identifies the active page
// Navigate: Redirects the user from one route to another
// Route: Defines a particular URL and its corresponding component
// Routes: Holds all the routes of the website
// Link: Creates navigation links without reloading the page
=======
import "./App.css";

>>>>>>> origin/main
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
<<<<<<< HEAD
  Link,
} from "react-router-dom";

// Importing different page components of the FoodieChange website
=======
} from "react-router-dom";

>>>>>>> origin/main
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Deserts from "./Deserts";
import Cart from "./Cart";
import Orders from "./Orders";

<<<<<<< HEAD
// useSelector is used to access data stored in the Redux store
import { useSelector } from "react-redux";

// Importing ToastContainer to display notification messages
// ReactToastify CSS is used to style the toast notifications
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Importing Register and Login components for user authentication
import Register from "./Register";
import Login from "./Login";

// Main App component: Controls the overall website layout and navigation
function App() {

  // Get cart items from Redux
  // useSelector retrieves cart items from the global Redux store
=======
import { useSelector } from "react-redux";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {

  // Get cart items from Redux
>>>>>>> origin/main
  const cartItems = useSelector(
    (globalState) => globalState.cart.items
  );

  // Calculate total quantity of food items
<<<<<<< HEAD
  // reduce() adds the quantity of every item in the cart
  // This value is displayed beside the Cart navigation link
=======
>>>>>>> origin/main
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

<<<<<<< HEAD
  // Retrieve logged-in user details from localStorage
  // JSON.parse converts the stored JSON string into a JavaScript object
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Logout function: Used to log out the currently logged-in user
  let logoutLogics = () => {
    // Remove logged-in user details from localStorage
    localStorage.removeItem("loggedInUser");

    // Refresh the page to update the application after logout
    window.location.reload();
  };

  // return() displays the website UI in the browser
  return (
    // BrowserRouter enables routing throughout the website
    <BrowserRouter>
      <div className="app-container">

        {/* Navigation Bar: Contains the logo and website navigation links */}
        <nav className="navbar">

          {/* Website logo and brand name */}
=======
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Navigation Bar */}
        <nav className="navbar">

>>>>>>> origin/main
          <div className="logo">
            <span className="logo-icon">🍽️</span>
            <h2>
              Foodie<span>Change</span>
            </h2>
          </div>

<<<<<<< HEAD
          {/* Navigation links allow users to move between website pages */}
          <div className="nav-links">

            {/* NavLink navigates to the Home page */}
            {/* isActive checks whether the current page is active */}
=======
          <div className="nav-links">

>>>>>>> origin/main
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>

<<<<<<< HEAD
            {/* Navigation link for Vegetarian food items */}
=======
>>>>>>> origin/main
            <NavLink
              to="/veg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Veg
            </NavLink>

<<<<<<< HEAD
            {/* Navigation link for Non-Vegetarian food items */}
=======
>>>>>>> origin/main
            <NavLink
              to="/nonveg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Non-Veg
            </NavLink>

<<<<<<< HEAD
            {/* Navigation link for Desserts */}
=======
>>>>>>> origin/main
            <NavLink
              to="/deserts"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Deserts
            </NavLink>

<<<<<<< HEAD
            {/* Cart navigation link */}
            {/* Displays the total quantity of items added to the cart */}
=======
>>>>>>> origin/main
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              🛒 Cart ({cartCount})
            </NavLink>

<<<<<<< HEAD
            {/* Navigation link for creating a new user account */}
            <NavLink
              to="/register"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Register
            </NavLink>

            {/* Conditional rendering checks whether a user is logged in */}
            {/* If user exists, display welcome message and Logout button */}
            {/* Otherwise, display the Login link */}
            {user ? (
              <>
                {/* Displays the email of the logged-in user */}
                <span>Welcome {user.email}</span>

                {/* Calls logoutLogics function when Logout is clicked */}
                <button onClick={logoutLogics}>Logout</button>
              </>
            ) : (
              // Display Login link when no user is logged in
              <Link to="/login" className="nav-link">
                <span>Login</span>
              </Link>
            )}

            {/* Navigation link for viewing previously placed orders */}
=======
>>>>>>> origin/main
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              📦 Orders
            </NavLink>

          </div>

<<<<<<< HEAD
        </nav>

        {/* Website Pages */}
        {/* Routes displays the component based on the current URL */}
        <main>
          <Routes>

            {/* Default route: Redirects the root URL to the Home page */}
            {/* replace prevents the previous URL from remaining in history */}
=======
          <div className="nav-tagline">
            Fresh Food, Happy Life ❤️
          </div>

        </nav>

        {/* Website Pages */}
        <main>
          <Routes>

>>>>>>> origin/main
            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

<<<<<<< HEAD
            {/* Displays Home component when URL is /home */}
            <Route path="/home" element={<Home />} />

            {/* Displays Vegetarian food page */}
            <Route path="/veg" element={<Veg />} />

            {/* Displays Non-Vegetarian food page */}
            <Route path="/nonveg" element={<Nonveg />} />

            {/* Displays Desserts page */}
            <Route path="/deserts" element={<Deserts />} />

            {/* Displays Shopping Cart page */}
            <Route path="/cart" element={<Cart />} />

            {/* Displays User Registration page */}
            <Route path="/register" element={<Register />} />

            {/* Displays User Login page */}
            <Route path="/login" element={<Login />} />

            {/* Displays Orders page */}
            <Route path="/orders" element={<Orders />} />

            {/* Wildcard route: Handles URLs that do not match any defined route */}
            {/* Redirects unknown URLs to the Home page */}
=======
            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<Nonveg />} />

            <Route path="/deserts" element={<Deserts />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="/orders" element={<Orders />} />

>>>>>>> origin/main
            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />

          </Routes>
        </main>

      </div>

      {/* Toast Notifications */}
<<<<<<< HEAD
      {/* ToastContainer displays success, error and other notification messages */}
      {/* position: Displays notifications at the top-right corner */}
      {/* autoClose: Automatically closes notifications after 2000 milliseconds */}
      {/* theme: Applies colored notification styling */}
      {/* newestOnTop: Displays the latest notification first */}
=======
>>>>>>> origin/main
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
        newestOnTop
      />

    </BrowserRouter>
  );
}

<<<<<<< HEAD
// Exporting App component so it can be imported and rendered in main.jsx
export default App;
=======
export default App;
>>>>>>> origin/main

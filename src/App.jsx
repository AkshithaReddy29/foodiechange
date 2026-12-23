
import "./App.css";

// Importing required components from React Router
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
  Link,
} from "react-router-dom";

// Importing all page components
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Deserts from "./Deserts";
import Cart from "./Cart";
import Orders from "./Orders";

// Importing useSelector to access Redux store data
import { useSelector } from "react-redux";

// Importing ToastContainer to display notification messages
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Importing Register and Login components
import Register from "./Register";
import Login from "./Login";

function App() {

  // Getting cart items from Redux store
  const cartItems = useSelector(
    (globalState) => globalState.cart.items
  );

  // Calculating total quantity of items in the cart
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Getting logged-in user details from local storage
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Logout function to remove user details and reload the page
  let logoutLogics = () => {
    localStorage.removeItem("loggedInUser");
    window.location.reload();
  };

  return (
    // BrowserRouter enables navigation between different pages
    <BrowserRouter>
      <div className="app-container">

        {/* Navigation bar section */}
        <nav className="navbar">

          {/* Website logo and name */}
          <div className="logo">
            <span className="logo-icon">🍽️</span>
            <h2>
              Foodie<span>Change</span>
            </h2>
          </div>

          {/* Navigation links for different pages */}
          <div className="nav-links">

            {/* Home page navigation */}
            <NavLink
              to="/home"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Home
            </NavLink>

            {/* Veg page navigation */}
            <NavLink
              to="/veg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Veg
            </NavLink>

            {/* Non-Veg page navigation */}
            <NavLink
              to="/nonveg"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Non-Veg
            </NavLink>

            {/* Desserts page navigation */}
            <NavLink
              to="/deserts"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Deserts
            </NavLink>

            {/* Cart navigation with total item count */}
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              🛒 Cart ({cartCount})
            </NavLink>

            {/* Registration page navigation */}
            <NavLink
              to="/register"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              Register
            </NavLink>

            {/* Displaying user details and Logout button if logged in */}
            {user ? (
              <>
                <span>Welcome {user.email.substring(0,user.email.indexOf("@"))}</span>
                <button onClick={logoutLogics}>Logout</button>
              </>
            ) : (
              // Displaying Login link if user is not logged in
              <Link to="/login" className="nav-link">
                <span>Login</span>
              </Link>
            )}

            {/* Orders page navigation */}
            <NavLink
              to="/orders"
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              📦 Orders
            </NavLink>

          </div>

          {/* Website tagline */}
          <div className="nav-tagline">
            Fresh Food, Happy Life ❤️
          </div>

        </nav>

        {/* Main section to display different pages */}
        <main>
          <Routes>

            {/* Redirecting the root URL to Home page */}
            <Route
              path="/"
              element={<Navigate to="/home" replace />}
            />

            {/* Defining routes for all website pages */}
            <Route path="/home" element={<Home />} />

            <Route path="/veg" element={<Veg />} />

            <Route path="/nonveg" element={<Nonveg />} />

            <Route path="/deserts" element={<Deserts />} />

            <Route path="/cart" element={<Cart />} />

            <Route path="/register" element={<Register />} />

            <Route path="/login" element={<Login />} />

            <Route path="/orders" element={<Orders />} />

            {/* Redirecting invalid URLs to Home page */}
            <Route
              path="*"
              element={<Navigate to="/home" replace />}
            />

          </Routes>
        </main>

      </div>

      {/* Displaying toast notification messages */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
        newestOnTop
      />

    </BrowserRouter>
  );
}

// Exporting App component for use in other files
export default App;

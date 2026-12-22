// Importing React to create and manage React components
import React from "react";

// Importing ReactDOM to render React components into the browser DOM
import ReactDOM from "react-dom/client";

// Importing the main App component of the FoodieChange website
import App from "./App";

// Importing Provider to make Redux store available to all React components
import { Provider } from "react-redux";

// Importing the Redux store which manages the application state
import Store from "./Store";

// createRoot() creates the root of the React application
// document.getElementById("root") selects the root element from index.html
// render() displays the React application inside that root element
ReactDOM.createRoot(document.getElementById("root")).render(

  // Provider connects the Redux store with the entire React application
  // store={Store} makes Redux data accessible to all child components
  <Provider store={Store}>

    {/* App is the main component containing all website pages and routes */}
    <App />

  </Provider>
);
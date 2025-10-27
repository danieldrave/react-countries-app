import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";

// Component imports
import App from "./App.jsx";
import Country from "./components/Country/Country.jsx";

export const router = createBrowserRouter([
  {
    path: `/`,
    element: <App />
  },
  {
    path: `/country/:id`,
    element: <Country />
  }
]);
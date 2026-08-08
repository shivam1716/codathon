import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import StudentProvider from "./context/StudentProvider";
import { ThemeProvider } from "./context/ThemeContext";

import "./index.css";
import "./styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <StudentProvider>
          <App />
        </StudentProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);
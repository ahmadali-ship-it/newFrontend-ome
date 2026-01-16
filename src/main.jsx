import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { Scanner } from "./context/authGaurd";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Scanner>
        <App />
      </Scanner>
    </BrowserRouter>
  </StrictMode>
);

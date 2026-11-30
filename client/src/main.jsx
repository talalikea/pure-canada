import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import EditFundraising from "./components/EditFundraising.jsx";
import { LanguageProvider } from "./context/LanguageContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <LanguageProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/edit-fundraising" element={<EditFundraising />} />
        </Routes>
      </LanguageProvider>
    </Router>
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar.tsx";
import Footer from "./Components/Footer/Footer.tsx";
import ScrollToTop from "./Components/ScrollToTop/ScrollToTop.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <div className="appWrapper">
      <NavBar />
      <main className="mainContent">
        <BrowserRouter>
          <ScrollToTop />
          <App />
        </BrowserRouter>
      </main>
      <Footer />
    </div>
  </StrictMode>
);

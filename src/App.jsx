
import { useEffect, useState } from "react";

import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Process from "./pages/Process";
import Contact from "./pages/Contact";

import "./index.css";

function App() {
  const path = window.location.pathname.toLowerCase();

  const [authStatus, setAuthStatus] = useState("checking");

  useEffect(() => {
    if (path !== "/admin") return;

    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      window.location.replace("/admin/login");
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await fetch(
          "https://flowmint-backend-vnaq.onrender.com/api/auth/me",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Invalid or expired token");
        }

        setAuthStatus("authenticated");
      } catch (error) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminUser");

        window.location.replace("/admin/login");
      }
    };

    verifyToken();
  }, [path]);

  // Admin login page
  if (path === "/admin/login") {
    return <AdminLogin />;
  }

  // Protected admin dashboard
  if (path === "/admin") {
    if (authStatus === "checking") {
      return <p>Verifying admin access...</p>;
    }

    if (authStatus !== "authenticated") {
      return null;
    }

    return <AdminDashboard />;
  }

  let currentPage;

  switch (path) {
    case "/":
      currentPage = <Home />;
      break;
    case "/about":
      currentPage = <About />;
      break;
    case "/services":
      currentPage = <Services />;
      break;
    case "/projects":
      currentPage = <Projects />;
      break;
    case "/process":
      currentPage = <Process />;
      break;
    case "/contact":
      currentPage = <Contact />;
      break;
    default:
      currentPage = <Home />;
  }

  return (
    <>
      <Navbar />
      {currentPage}
      <Footer />
    </>
  );
}

export default App;

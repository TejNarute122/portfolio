import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import AnimatedHeader from "./MyComponent/Header";
import About from "./MyComponent/About";
import Projects from "./MyComponent/Projects";
import Contact from "./MyComponent/contact";
import AdminLogin from "./MyComponent/admin";
import AdminPanel from "./MyComponent/adminPanel";
import Msg from "./MyComponent/msg";
import FloatingNav from "./MyComponent/floatingNav";
import CreateProject from "./MyComponent/createProject";
import AllProjects from "./MyComponent/AllProjects";
import Gallery from "./MyComponent/gallery"; // 
  
 

// ✅ NEW IMPORTS
import CreateCertificate from "./MyComponent/createCertificate";
import Certificate from "./MyComponent/certificate";
import CreateGallery from "./MyComponent/createGallery";

const AppWrapper = () => {
  const [adminLoggedIn, setAdminLoggedIn] = useState(
    localStorage.getItem("adminLoggedIn") === "true"
  );

  const location = useLocation();

  const handleLogin = () => {
    localStorage.setItem("adminLoggedIn", "true");
    setAdminLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    setAdminLoggedIn(false);
  };

  return (
    <>
      {/* Show floating nav only on homepage */}
      {location.pathname === "/" && <FloatingNav />}

      <Routes>
        {/* Portfolio homepage */}
        <Route
          path="/"
          element={
            <>
              <AnimatedHeader />
              <About />
              <Projects />
              <Gallery />
              <Contact />
              
              <div id="cursor-shadow"></div>
            </>
          }
        />

        {/* More Projects Page */}
        <Route path="/all-projects" element={<AllProjects />} />
        <Route path="/certificates" element={<Certificate />} />
        <Route path="/createGallery" element={<CreateGallery />} />

        {/* Admin Login */}
        <Route
          path="/admin"
          element={
            adminLoggedIn ? (
              <Navigate to="/admin/panel" replace />
            ) : (
              <AdminLogin onLogin={handleLogin} />
            )
          }
        />

        {/* Admin Panel */}
        <Route
          path="/admin/panel"
          element={
            adminLoggedIn ? (
              <AdminPanel onLogout={handleLogout} />
            ) : (
              <Navigate to="/admin" replace />
            )
          }
        />
       {/* Create Gallery */}
        <Route
          path="/createGallery"
          element={
            adminLoggedIn ? <CreateGallery /> : <Navigate to="/admin" replace />
          }
        />
        {/* Create Project */}
        <Route
          path="/createProject"
          element={
            adminLoggedIn ? <CreateProject /> : <Navigate to="/admin" replace />
          }
        />

        {/* View Messages */}
        <Route
          path="/messages"
          element={
            adminLoggedIn ? <Msg /> : <Navigate to="/admin" replace />
          }
        />

        {/* ✅ View Certificates - Public */}
        <Route path="/certificates" element={<Certificate />} />

        {/* ✅ Upload Certificate - Admin Only */}
        <Route
          path="/createCertificate"
          element={
            adminLoggedIn ? (
              <CreateCertificate />
            ) : (
              <Navigate to="/admin" replace />
            )
          }
        />
      </Routes>
    </>
  );
};

const App = () => (
  <Router>
    <AppWrapper />
  </Router>
);

export default App;

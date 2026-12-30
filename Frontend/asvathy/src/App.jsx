
import { useState } from "react";
import "./App.css";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Skills from "./pages/Skills.jsx";
import Projects from "./pages/Projects.jsx";
import Education from "./pages/Education.jsx";
import Contact from "./pages/Contact.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

function App() {
  const [page, setPage] = useState("Home");

  return (
    <div>
      <nav>
        <h2>My Portfolio</h2>

        <button onClick={() => setPage("Home")}>Home</button>
        <button onClick={() => setPage("About")}>About</button>
        <button onClick={() => setPage("Skills")}>Skills</button>
        <button onClick={() => setPage("Projects")}>Projects</button>
        <button onClick={() => setPage("Education")}>Education</button>
        <button onClick={() => setPage("Contact")}>Contact</button>
        <button onClick={() => setPage("Admin")}>Admin</button>
      </nav>

      {page === "Home" && <Home />}
      {page === "About" && <About />}
      {page === "Skills" && <Skills />}
      {page === "Projects" && <Projects />}
      {page === "Education" && <Education />}
      {page === "Contact" && <Contact />}
      {page === "Admin" && <AdminDashboard />}

    </div>
  );
}

export default App;

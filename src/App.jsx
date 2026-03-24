import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";

import CaseStudyPixora from "./pages/CaseStudyPixora";
import CaseStudySaaS from "./pages/CaseStudySaaS";
import CaseStudyMobile from "./pages/CaseStudyMobile";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        {/* GLOBAL NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* CASE STUDY ROUTES */}
            <Route path="/case-study/pixora" element={<CaseStudyPixora />} />
            <Route path="/case-study/saas" element={<CaseStudySaaS />} />
            <Route path="/case-study/mobile" element={<CaseStudyMobile />} />
          </Routes>
        </main>

        {/* GLOBAL FOOTER */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

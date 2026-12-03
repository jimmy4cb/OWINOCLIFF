
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Shared navigation component
import Navbar from './components/Navbar';

// Website pages
import Home from './pages/Home';
import About from './pages/About';
import Education from './pages/Education';
import LearningJourney from './pages/LearningJourney';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

// Main stylesheet
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Navigation displayed on every page */}
        <Navbar />

        {/* Individual website pages */}
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/education" element={<Education />} />

          <Route
            path="/learning-journey"
            element={<LearningJourney />}
          />

          <Route path="/projects" element={<Projects />} />

          <Route path="/contact" element={<Contact />} />

          {/* Unknown addresses return visitors to Home */}
          <Route path="*" element={<Home />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;

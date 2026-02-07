import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import AboutLegacy from './pages/AboutLegacy';
import AboutVision from './pages/AboutVision';
import PrincipalDesk from './pages/PrincipalDesk';
import Management from './pages/Management';
import AcademicsCurriculum from './pages/AcademicsCurriculum';
import AcademicCalendar from './pages/AcademicCalendar';
import Faculty from './pages/Faculty';
import Laboratories from './pages/Laboratories';
import AdmissionProcedure from './pages/AdmissionProcedure';
import FeeStructure from './pages/FeeStructure';
import Prospectus from './pages/Prospectus';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import './App.css';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <Router basename="/">
      <div className="min-h-screen flex flex-col">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <Header onMenuClick={toggleSidebar} />

        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about-legacy" element={<AboutLegacy />} />
            <Route path="/about-vision" element={<AboutVision />} />
            <Route path="/principal-desk" element={<PrincipalDesk />} />
            <Route path="/management" element={<Management />} />
            <Route path="/academics-curriculum" element={<AcademicsCurriculum />} />
            <Route path="/academic-calendar" element={<AcademicCalendar />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/laboratories" element={<Laboratories />} />
            <Route path="/admission-procedure" element={<AdmissionProcedure />} />
            <Route path="/fee-structure" element={<FeeStructure />} />
            <Route path="/prospectus" element={<Prospectus />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

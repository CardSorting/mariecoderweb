import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Manifesto } from './pages/Manifesto';
import { Docs } from './pages/Docs';
import { Pitch } from './pages/Pitch';
import { MarieHeartbeat } from './components/MarieHeartbeat';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/docs" element={<Docs />} />
          <Route path="/docs/:id" element={<Docs />} />
          <Route path="/pitch" element={<Pitch />} />
        </Routes>
        <Footer />
        <MarieHeartbeat />
      </div>
    </Router>
  );
}

export default App;

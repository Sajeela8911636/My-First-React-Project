import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        {/* Jab URL "/" ho toh Home page dikhao */}
        <Route path="/" element={<Home />} />

        {/* Jab URL "/about" ho toh About page dikhao */}
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
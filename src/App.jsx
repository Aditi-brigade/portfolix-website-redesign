import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BlobCursor from "./components/BlobCursor";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

// App.jsx is the root component. It wraps everything in a Router so
// React Router DOM can handle navigation between pages.
function App() {
  return (
    <Router>
      <BlobCursor />
      {/* Navbar appears on every page */}
      <Navbar />

      {/* Routes define which page component to show for each URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer appears on every page */}
      <Footer />
    </Router>
  );
}

export default App;

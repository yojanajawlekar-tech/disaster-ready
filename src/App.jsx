import { Routes, Route } from "react-router-dom";

import Navbar from "./assets/components/Navbar";
import Home from "./pages/Home";
import Disasters from "./pages/Disasters";
import Earthquake from "./pages/Earthquake";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/disasters" element={<Disasters />} />
          <Route
            path="/disasters/earthquake"
            element={<Earthquake />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
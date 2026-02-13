import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Apps from "./pages/Apps";
import Contact from "./pages/Contact";
import CapCut from "./pages/CapCut";
import AfterEffects from "./pages/AfterEffects";
import Lightroom from "./pages/Lightroom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/apps/capcut" element={<CapCut />} />
        <Route path="/apps/after-effects" element={<AfterEffects />} />
        <Route path="/apps/lightroom" element={<Lightroom />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

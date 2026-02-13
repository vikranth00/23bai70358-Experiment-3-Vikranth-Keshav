import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AfterEffects() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f2027" }}>
      <Navbar />
      <div className="container text-white py-5">
        <h1 className="fw-bold">Adobe After Effects Pro</h1>
        <p className="text-muted">Information about After Effects Pro features and mods.</p>
      </div>
      <Footer />
    </div>
  )
}

export default AfterEffects;

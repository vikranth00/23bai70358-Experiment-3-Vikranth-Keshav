import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Apps() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f2027" }}>
      <Navbar />
      <div className="container text-white py-5">
        <h1 className="fw-bold">Apps</h1>
        <p className="text-muted">Browse available modded apps and premium unlocked versions.</p>
      </div>
      <Footer />
    </div>
  )
}

export default Apps;

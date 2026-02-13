import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CapCut() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f2027" }}>
      <Navbar />
      <div className="container text-white py-5">
        <h1 className="fw-bold">CapCut Pro</h1>
        <p className="text-muted">Details about CapCut Pro (modded) and download/options.</p>
      </div>
      <Footer />
    </div>
  )
}

export default CapCut;

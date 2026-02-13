import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Lightroom() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f2027" }}>
      <Navbar />
      <div className="container text-white py-5">
        <h1 className="fw-bold">Adobe Lightroom Pro</h1>
        <p className="text-muted">Info about Lightroom Pro features and mod availability.</p>
      </div>
      <Footer />
    </div>
  )
}

export default Lightroom;

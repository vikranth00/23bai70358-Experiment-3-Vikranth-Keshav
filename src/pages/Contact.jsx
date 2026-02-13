import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  return (
    <div style={{ minHeight: "100vh", background: "#0f2027" }}>
      <Navbar />
      <div className="container text-white py-5">
        <h1 className="fw-bold">Contact</h1>
        <p className="text-muted">Get in touch with the ModMarket team.</p>
      </div>
      <Footer />
    </div>
  )
}

export default Contact;

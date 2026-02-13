import { Link } from "react-router-dom";

function CardComponent({ title, text, to = '#' }) {
  return (
    <div className="col-md-4 mb-4">
      <div 
        className="text-white p-4 h-100"
        style={{
          borderRadius: "18px",
          background: "linear-gradient(135deg, #1f3c4c, #2c5364)",
          boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
        }}
      >
        <h4 className="mb-3">{title}</h4>
        <p className="mb-4">{text}</p>
        <Link to={to} className="w-100 d-block">
          <button className="btn btn-outline-warning w-100">
            Open
          </button>
        </Link>
      </div>
    </div>
  )
}

export default CardComponent;

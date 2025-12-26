import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="home-card">
        <h1>Irusquieta Sounds</h1>
        <p>Donde encontrarás los mejores productos de audio al mejor precio.</p>
        <button
          className="home-button"
          onClick={() => navigate("/products")}
          aria-label="Ver productos"
        >
          Productos <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default Home;

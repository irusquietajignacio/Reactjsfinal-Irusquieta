import { Link } from "react-router-dom";

const Item = ({ product }) => {
  return (
    <div className="card">
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "100%", borderRadius: "8px" }}
      />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <Link to={`/item/${product.id}`}>
        <button>Ver detalle</button>
      </Link>
    </div>
  );
};

export default Item;

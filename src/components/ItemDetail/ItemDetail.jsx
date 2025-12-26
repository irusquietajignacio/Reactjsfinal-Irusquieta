import { useState } from "react";
import ItemCount from "../ItemCount/ItemCount";
import { useCart } from "../../context/CartContext";

const ItemDetail = ({ product }) => {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  // Normalize stock: if product.stock is missing treat as available (null means unknown/unlimited)
  const stockValue =
    product && product.stock != null && product.stock !== ""
      ? Number(product.stock)
      : null;

  const handleAdd = (qty) => {
    addItem(product, qty);
    setAdded(true);
  };

  return (
    <div className="container card">
      <img
        src={product.image}
        alt={product.title}
        style={{ maxWidth: "300px" }}
      />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <h3>${product.price}</h3>

      {stockValue === 0 && <p>Producto sin stock</p>}

      {!added && (stockValue === null || stockValue > 0) && (
        <ItemCount stock={stockValue} onAdd={handleAdd} />
      )}

      {added && <p>Producto agregado al carrito ✔</p>}
    </div>
  );
};

export default ItemDetail;

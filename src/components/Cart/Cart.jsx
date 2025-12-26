import { useCart } from "../../context/CartContext";
import CartItem from "../CartItem/CartItem";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, totalPrice, clearCart } = useCart();

  if (cart.length === 0) return <p className="container">Carrito vacío</p>;

  return (
    <div className="container">
      {cart.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}

      <h3>Total: ${totalPrice}</h3>

      <button onClick={clearCart}>Vaciar carrito</button>
      <Link to="/checkout">
        <button>Finalizar compra</button>
      </Link>
    </div>
  );
};

export default Cart;

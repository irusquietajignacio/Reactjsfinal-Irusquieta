import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

const CartWidget = () => {
  const { totalQuantity } = useCart();

  return <Link to="/cart">🛒 {totalQuantity > 0 && totalQuantity}</Link>;
};

export default CartWidget;

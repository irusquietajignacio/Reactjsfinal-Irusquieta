import { useState } from "react";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import { useCart } from "../../context/CartContext";

const CheckoutForm = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError(null);

    const order = {
      buyer: {
        name: e.target.name.value,
        email: e.target.email.value,
      },
      items: cart.map((it) => ({
        id: it.id,
        title: it.title || it.name || "",
        price: Number(it.price) || 0,
        quantity: it.quantity,
        subtotal: Number(it.price) * it.quantity || 0,
      })),
      total: Number(totalPrice) || 0,
      date: Timestamp.fromDate(new Date()),
    };

    try {
      const docRef = await addDoc(collection(db, "orders"), order);
      setOrderId(docRef.id);
      clearCart();
    } catch (err) {
      console.error("Error creating order:", err);
      setError(
        err?.message ||
          "No fue posible crear la orden. Revisa las reglas de Firestore."
      );
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="container">
        <h2>Compra realizada con éxito 🎉</h2>
        <p>
          ID de orden: <strong>{orderId}</strong>
        </p>
      </div>
    );
  }

  return (
    <form className="container card" onSubmit={handleSubmit}>
      <input name="name" placeholder="Nombre" required />
      <input name="email" placeholder="Email" required />

      {error && <p style={{ color: "#b00020" }}>Error: {error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Procesando..." : "Confirmar compra"}
      </button>
    </form>
  );
};

export default CheckoutForm;

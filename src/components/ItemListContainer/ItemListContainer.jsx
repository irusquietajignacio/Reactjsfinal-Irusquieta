import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemList from "../ItemList/ItemList";

const ItemListContainer = () => {
  // null = loading, [] = loaded but empty, [...] = products
  const [products, setProducts] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const productsRef = collection(db, "products");
    const q = query(productsRef, where("category", "==", "audio"));

    const fetchProducts = async () => {
      try {
        const res = await getDocs(q);
        setProducts(res.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      } catch (err) {
        console.error("Error loading products:", err);
        setError(err.message || String(err));
        setProducts([]);
      }
    };

    fetchProducts();
  }, []);

  if (products === null)
    return <p className="container">Cargando productos...</p>;
  if (error)
    return (
      <p className="container">
        Error al cargar productos: {error}. Revisa las reglas de Firestore o la
        configuración de la base de datos.
      </p>
    );
  if (products.length === 0)
    return <p className="container">No hay productos disponibles.</p>;

  return <ItemList products={products} />;
};

export default ItemListContainer;

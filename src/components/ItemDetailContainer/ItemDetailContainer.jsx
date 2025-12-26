import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";
import ItemDetail from "../ItemDetail/ItemDetail";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const ref = doc(db, "products", itemId);
    getDoc(ref).then((res) => {
      setProduct({ id: res.id, ...res.data() });
    });
  }, [itemId]);

  if (!product) return <p className="container">Cargando producto...</p>;

  return <ItemDetail product={product} />;
};

export default ItemDetailContainer;

import { useState } from "react";

const ItemCount = ({ stock, onAdd }) => {
  const [count, setCount] = useState(1);

  // If stock is null/undefined treat as unlimited
  const max = stock == null ? Infinity : Number(stock);

  return (
    <div>
      <button onClick={() => count > 1 && setCount(count - 1)}>-</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => count < max && setCount(count + 1)}>+</button>
      <br />
      <br />
      <button onClick={() => onAdd(count)}>Agregar al carrito</button>
    </div>
  );
};

export default ItemCount;

import { useState } from "react";
function Compteur() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <span data-testid="count">{count}</span>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  );
}
export default Compteur;

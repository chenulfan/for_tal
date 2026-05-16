import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => setCount(prev => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  return (
    <div style={{ padding: 32, fontFamily: "system-ui, sans-serif", textAlign: "center" }}>
      <h1>{count}</h1>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button onClick={decrement}>-</button>
        <button onClick={increment}>+</button>
        <button onClick={reset}>Reset</button>
      </div>
      {count === 0 && <p style={{ color: "#9ca3af" }}>Click harder!</p>}
    </div>
  );
}

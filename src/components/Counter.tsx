import React, { useState } from "react";

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        margin: "20px",
        borderRadius: "8px",
      }}
    >
      <h2>Counter App</h2>
      <div style={{ marginBottom: "10px" }}>
        <span
          data-testid="count-value"
          style={{ fontSize: "24px", margin: "0 20px" }}
        >
          Count: {count}
        </span>
      </div>
      <div>
        <button
          onClick={increment}
          data-testid="increment-button"
          style={{ marginRight: "10px", padding: "8px 16px", fontSize: "16px" }}
        >
          Increment
        </button>
        <button
          onClick={decrement}
          data-testid="decrement-button"
          style={{ padding: "8px 16px", fontSize: "16px" }}
        >
          Decrement
        </button>
      </div>
    </div>
  );
};

export default Counter;

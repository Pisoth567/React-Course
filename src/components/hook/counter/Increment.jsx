import React from "react";
import { useState } from "react";
import "./style.css";
const Increment = () => {
  const [count, getCount] = useState(0);  

  return (
    <div className="container">
      <h1>{count}</h1>
      <div className="btn">
        <button onClick={() => getCount(count + 1)}>+</button>
        <button onClick={() => getCount(count - 1)}>-</button>
      </div>
    </div>
  );
};

export default Increment;

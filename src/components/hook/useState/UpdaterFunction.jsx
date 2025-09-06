import "./useStateStyle.css";

import React, { useState } from "react";

const UpdaterFunction = () => {
  const [number, setNumber] = useState(0);
  const onIncrement = () => {
    setTimeout(function () {
      setNumber(function (cv) {
        return cv + 1;
      });
    }, 3000);
  };
  return (
    <div className="container">
      <h1 className="value">{number}</h1>
      <button onClick={onIncrement}>Increment</button>
    </div>
  );
};

export default UpdaterFunction;

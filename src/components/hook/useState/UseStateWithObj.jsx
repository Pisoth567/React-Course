import React, { useState } from "react";
import "./useStateStyle.css"
const person = {
  name: "Pisoth",
  age: 19,
  position: "IT Manager",
};

const UseStateWithObj = () => {
  const [user, setUser] = useState(person);
  return <div>
    <h1>{user.name}</h1>
    <h1>{user.age}</h1>
    <h1>{user.position}</h1>
    <button onClick={() => setUser({...person, age:21})}>Change</button>
  </div>;
};

export default UseStateWithObj;

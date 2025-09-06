import React from "react";
const user = ["Pisoth", "SeyHa", "Huy", "Ravy"];
// const person = user.map((n)=> <h2>{n}</h2>);
const User = () => {
  return (
    <div>
      {user.map((n) => (
        <h2>{n}</h2>
      ))}
    </div>
  );
};

export default User;

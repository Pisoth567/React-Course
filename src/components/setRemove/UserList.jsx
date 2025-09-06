import React, { useState } from "react";
import User from "./User";
import { people } from "../../data";

const UserList = () => {
  const [person, setPerson] = useState(people);

  function getUserId(id) {
    setPerson(person.filter((u) => u.id !== id));
  }
  
  return (
    <div className="container">
      {person.map((p) => (
        <User {...p} getId={getUserId} key={p.id} />
      ))}
      <button className="btn" onClick={() => setPerson([])}>
        Remove All
      </button>
    </div>
  );
};

export default UserList;

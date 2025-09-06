import React from "react";
import p1 from "../../assets/p1.jpg";
import "./userStyle.css";
const User = (props) => {
  const { img, name, age, job, id, getId } = props;
  const handleClick = () => getId(id);
  return (
    <article className="card">
      <img src={img} alt="" />
      <h3>{name}</h3>
      <h3>{age}</h3>
      <h3>{job}</h3>
      <button onClick={handleClick}>Remove</button>
    </article>
  );
};

export default User;

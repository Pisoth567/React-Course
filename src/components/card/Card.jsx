import React from "react";
import "./card.css";
const Card = (props) => {
  const { img, brand, details, price } = props;
  return (
    <article>
      <img src={img} alt="product" />
      <h3>{brand}</h3>
      <p>{details}</p>
      <span>{price}</span>
    </article>
  );
}; 

export default Card;

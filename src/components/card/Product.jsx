import React from "react";
import s1 from "../../assets/shoes/s1.jpg";
import s2 from "../../assets/shoes/s2.jpg";
import s3 from "../../assets/shoes/s3.jpg";
import Card from "./Card";

const products = [
  {
    id: 1,
    img: s1,
    brand: "Y3KVB",
    details:
      "Mens Sneakers Fashion Casual Running Shoes Lover Gym Shoes Light Breathe Comfort Outdoor Air",
    price: "$100.00",
  },
  {
    id: 2,
    img: s2,
    brand: "PUMMA",
    details:
      "Mens Sneakers Fashion Casual Running Shoes Lover Gym Shoes Light Breathe Comfort Outdoor Air",
    price: "$120.00",
  },
  {
    id: 3,
    img: s3,
    brand: "ZXCFASHION",
    details:
      "Mens Sneakers Fashion Casual Running Shoes Lover Gym Shoes Light Breathe Comfort Outdoor Air",
    price: "$50.00",
  },
];
// const filterProduct = products.filter((fp) => fp.brand === "PUMMA");
const Product = () => {
  return (
    <>
      {products.map((p) => {
        return <Card {...p} key={p.id}/>;
      })}
    </> 
  );
};

export default Product;

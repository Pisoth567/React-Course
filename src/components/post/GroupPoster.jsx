import React from "react";
import Poster from "./Poster";
import "./poster.css"
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p4.jpg";

const GroupPoster = () => {
  return (
    <React.Fragment>
      <Poster name="Huy" imgSrc={p1} text="Sleeper Boy">
        <button>Click Me</button>
      </Poster>
      <Poster name="Sey Ha" imgSrc={p2} text="Require Mom" />
      <Poster name="Ravy" imgSrc={p3} text="Drinker Boy" />
    </React.Fragment>
  );
};

export default GroupPoster;

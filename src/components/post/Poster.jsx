import "./poster.css";
const Poster = ({imgSrc,name,text,children}) => {
    // Destructuring Props Obj template
    // const {imgSrc, name, text} = props;
  return (
    <article>
      <img src={imgSrc} alt="" />
      <h2>{name}</h2>
      <p>{text}</p>
      {children}
    </article>
  );
};

export default Poster;

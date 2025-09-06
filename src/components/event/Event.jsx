import React from "react";
const onChangeHandler = (e) => {
  return console.log(e.target.value)
}

const onClickHandler = (e) => {
  e.preventDefault()
  return console.log(e);
  
}
const Event = () => {
  return <form>
    <input onChange={onChangeHandler} type="text" />
    <button onClick={onClickHandler}>Click me</button>
  </form>;
};

export default Event;

import "./useStateStyle.css"
import React, { useState } from 'react'

const GetInputValue = () => {
    const [value, setValue] = useState("")
    function onChangeHandle(e){
        setValue(e.target.value)
        console.log(e.target.value);
        
    }

  return (
    <div className="container">
        <h1 className="value">{value}</h1>
        <input onChange={onChangeHandle} value={value} type="text" placeholder="Typing..." />
        <button onClick={() => setValue("")}>Clear</button>
    </div>
  )
}

export default GetInputValue
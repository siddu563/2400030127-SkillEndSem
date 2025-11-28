import React, { useState,useEffect } from 'react'

const Fourth = () => {
    const[x,setX]=useState(100);
    const[str,setStr]=useState("My name is siddu");
    const[bool,setBool]=useState(true);
      return (
    <div>
        <p>{x}</p>
        <p>{str}</p>
        <p>{str.slice(0,10)}</p>
        <p>{JSON.stringify(bool)}</p>
    </div>
  )
}

export default Fourth

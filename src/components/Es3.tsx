// import React from 'react'

import { useState, type ChangeEvent } from "react"

export default function Es3() {
    const [count , setCount ] = useState<number>(0)
    const handleSetCount  = (e: ChangeEvent<HTMLInputElement>)=>{
        setCount((prev)=> prev+1)
    }
  return (
    <div>
    <input type="text" onChange={handleSetCount}/>
    <h3>Component da render: {count} lan</h3>  
    </div>
  )
}

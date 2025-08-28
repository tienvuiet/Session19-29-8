// import React from 'react'

export default function Es1() {
    const carItems = [  
        {id: 1, name: "San pham A", price: 1000,quantity: 2 },
        {id: 2, name: "San pham B", price: 2000, quantity: 4}
    ]
    const total = carItems.reduce((sum, item )=>sum + item.price*item.quantity, 0)
  return (
    <ul>    
        {carItems.map((item)=>(<li>{item.id}: {item.name}-{item.price}-{item.quantity}</li>))}
        <h4>Tong gia tien : {total}</h4>
    </ul>
  )
}

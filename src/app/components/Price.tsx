
"use client"
import React, { useEffect, useState } from 'react'


type PriceProps = {
  price: number
  id: number
   options?: { title: string; additionalPrice: number }[]
}

const Price = ({ price, options ,id}: PriceProps) => {
    const [total, setTotal] = useState(price);
    const[quantity, setQuantity] = useState(1);
    const[selected, setSelected] = useState(0);

    useEffect(() => {
      setTotal(
        quantity * (options ? price + options[selected].additionalPrice : price)

      )
    }, [selected, price, options, quantity]);

    


  return (
    <div className='flex flex-col justify-center items-center gap-4 '>
      <h2>${total.toFixed(2)}</h2>
     {/* OPTION CONTAINER */}
      <div className='flex gap-8 my-4'>
      
        {options?.map((option , index) => (
          <button 
           key={option.title} 
              onClick={() => setSelected(index)}
            className='min-w-24 p-2 ring-1 ring-red-400 rounded-md'
          style={{background:selected === index ? "rgb(248, 113, 113)" : "white", 
          color:selected === index ? "white" : "red" }}>
            {option.title} 
          </button>
        ))}
      </div>
      {/* QUANTITY AND ADD TO CART BUTTON */}
      <div className='flex flex-row items-center '>
        <div className='flex  justify-between w-full p-3 ring-1 ring-red-400  '>
            <span>Quantity:</span>
           <div className='flex gap-4  '>
              <button onClick={() =>setQuantity(prev => prev > 1 ? prev - 1 : 1)}>{'<'}</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(prev => prev < 9 ? prev + 1 : 9)}>{'>'}</button>
           </div>

        </div>
            <button className='uppercase w-56 bg-red-500 text-white p-3 ring-1 ring-red-400 rounded-md'>Add to Cart</button>
    </div>
    </div>
  )
}

export default Price
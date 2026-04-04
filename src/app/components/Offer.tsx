import React from 'react'
import Image from 'next/image'
import CountDown from './CountDown'



function Offer() {
  return (
    <div className='bg-black h-screen flex flex-col   md:flex-row md:justify-between' >
      {/* TEXT COTAIER */}
      <div className='flex-1 flex flex-col items-center text-center justify-center gap-8 text-white p-6'>
        <h1 className='font-bold text-5xl xl:text-6xl '>jkklml</h1>
        <p className='text-white xl:text-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia fugit explicabo ipsum adipisci officia corpor</p>
      <CountDown />

      <button className='bg-red-500 px-6 py-3 rounded-sm'>Order Now</button>

      </div>
      {/* IMAGE COTAIER */}
      <div className='flex-1 w-full relative md:h-full'>
        <Image src="/temporary/p10.png" alt="" fill className='object-contain'/>
      </div>
      
    </div>
  )
}

export default Offer
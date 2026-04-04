import React from 'react'
import Image from 'next/image'

function CartPage() {
  return (
    <div className='h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex flex-col   text-red-500 lg:flex-row '>

      {/* PRODUCT CONTAINER */}
      <div className='h-1/2 p-4 flex flex-col justify-center overflow-scroll lg:h-full lg:w-2/3 2xl:w-1/2 lg:px-20 xl:px-40'>

        {/* SINGLE PRODUCT CONTAINER */}

        <div className='flex  items-center justify-between mb-4 '>


          <div>
            <h1 className='uppercase text-xl font-bold'> sisilian</h1>
            <span>large</span>
          </div>
          
          <h2 className='font-bold'>$19.99</h2>
          <span className='cursor-pointer'>x</span>
        </div>
        <div className='flex  items-center justify-between mb-4 '>

          <Image src="/temporary/p1.png" alt=""  width={100} height={100}  />

          <div>
            <h1 className='uppercase text-xl font-bold'> sisilian</h1>
            <span>large</span>
          </div>
          
          <h2 className='font-bold'>$19.99</h2>
          <span className='cursor-pointer'>x</span>
        </div>
        <div className='flex  items-center justify-between mb-4 '>

          <Image src="/temporary/p1.png" alt=""  width={100} height={100}  />

          <div>
            <h1 className='uppercase text-xl font-bold'> sisilian</h1>
            <span>large</span>
          </div>
          
          <h2 className='font-bold'>$19.99</h2>
          <span className='cursor-pointer'>x</span>
        </div>

      </div>

      {/* PAYMENT CONTAINER */}
      <div className='h-1/2 p-4 bg-fuchsia-50 flex flex-col justify-center gap-4 lg:h-full lg:w-1/3 2xl:w-1/2 lg:px-20 xl:px-40 2xl:text-xl 2xl:gap-6'>
        <div className='flex justify-between font-bold text-lg'>
          <span>Subtotal (3 items)</span>
          <span>$59.97</span>
        </div>
        <div className='flex justify-between font-bold text-lg'>
          <span>Service cost</span>
          <span>0</span>
        </div>
        <div className='flex justify-between font-bold text-lg'>
          <span>Delivery cost</span>
          <span className='text-green-700'>FREE</span>
        </div>
        <hr className='my-4' />
        <div className='flex justify-between font-bold text-lg'>
          <span>Total(INCL. VAT)</span>
          <span className='font-bold'>$81.97</span>
        </div>
        <button className='bg-red-500 text-white p3 rounded-md w-1/2 self-end'>
          Proceed to Checkout
        </button>
      </div>

    </div>
  )
}

export default CartPage
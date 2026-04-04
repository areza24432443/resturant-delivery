import React from 'react'

function OrderPage() {
  return (
    <div className='p-4 lg:px-20 xl:px-40 h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)]  '>
      <table className='w-full'>
      <thead>
        <tr className='text-left'>
          <th className='hidden md:block'>Order ID</th>
          <th>Date</th>
          <th>price</th>
          <th className='hidden md:block'>products</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr className='border-t text-sm md:text-base odd:bg-red-100'>
          <td className='hidden md:block py-6 px-1'>12345</td>
          <td className='py-6 px-1'>2023-09-15</td>
          <td className='py-6 px-1'>$59.97</td>
          <td className='hidden md:block py-6 px-1'>Pizza, Burger, Salad</td>
          <td className='py-6 px-1 text-red-500'>on the way(approx 30 mins)</td>
        </tr>
        <tr className='border-t text-sm md:text-base odd:bg-gray-100'>
          <td className='hidden md:block py-6 px-1'>67890</td>
          <td className='py-6 px-1'>2023-09-20</td>
          <td className='py-6 px-1'>$29.99</td>
          <td className='hidden md:block py-6 px-1'>Pasta, Garlic Bread</td>
          <td className='py-6 px-1'>In Progress</td>
        </tr>
        <tr className='border-t text-sm md:text-base odd:bg-gray-100'>
          <td className='hidden md:block py-6 px-1'>54321</td>
          <td className='py-6 px-1'>2023-09-25</td>
          <td className='py-6 px-1'>$19.99</td>
          <td className='hidden md:block py-6 px-1'>Sandwich, Fries</td>
          <td className='py-6 px-1'>Cancelled</td>
        </tr>


      </tbody>
    </table>

    </div>
  )
}

export default OrderPage
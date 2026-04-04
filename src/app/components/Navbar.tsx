

import CartIcon from './CartIcon'
import Menu from './Menu'
import Link from 'next/link'
import Image from 'next/image'


function Navbar() {

    const user = false
  return (
    <div className='h-12 text-red-500 flex justify-between p-4 items-center border-b-2 border-b-red-500  md:h-24 lg:px-20 xl:px-40'>
     {/* leftmenu */}
     <div className='hidden md:flex gap-4 flex-1'>
     <Link href="/">Homepage</Link>
      <Link href="/menu">Menu</Link>
       <Link href="/">Contact</Link>
       </div>
     {/* logo */}

     <Link href="/" className='text-xl md:font-bold flex-1 md:items-center'>MASSIMO</Link>

     {/* mobile menu */}
     <div className='md:hidden'>
        <Menu />
     </div>
     {/* Rightmeu */}
     <div className='hidden md:flex  gap-4 items-center justify-end  flex-1'>
        <div className=' md:absolute top-3 r-2 lg:static flex items-center  gap-2 cursor-pointer  bg-orange-300 rounded-md'>
            <Image src="/phone.png" alt="" width={20} height={20}/>
            <span>34434 7788889</span>
        </div>
       {!user ? (<Link href="/login">login</Link>) :
      (<Link href="/orders">Orders</Link>)}

      <CartIcon/>
       
       </div>

    </div>
  )
}

export default Navbar
"use client"
import React from 'react'
import Image from 'next/image'
import { useState } from 'react'
import { url } from 'inspector'
import Link from 'next/link'
import CartIcon from './CartIcon'

const Links = [
    {id:1 ,title:"Homepage" , url:"/"},
    {id:1 ,title:"Menu" , url:"/menu"},
    {id:1 ,title:"Working Hours" , url:"/"},
    {id:1 ,title:"Cantact" , url:"/"},


]

function Menu() {

    const [open,setOpen] = useState(false)
    //tempory
    const user = false
  return (
    <div >
        {!open ? (<Image src="/open.png" alt='' width={20} height={20} onClick={()=>setOpen(true)}/>) : 
        (<Image src="/close.png" alt='' width={20} height={20} onClick={()=>setOpen(false)}/>)

        }

        {open &&<div className='bg-red-500 text-white top-24 left-0 absolute w-full h-[calc(100vh-6rem)] flex flex-col gap-8 justify-center items-center text-3xl'>
            {
                Links.map((item)=>(
                    <Link href={item.url} key={item.id} onClick={()=>setOpen(false)}>{item.title}</Link>
                ))
            }
            {!user ? (<Link href="/login" onClick={()=>setOpen(false)}>Login</Link>) :

               (<Link href="/orders" onClick={()=>setOpen(false)}>Orders</Link>)
            }
            <Link href="/cart" onClick={()=>setOpen(false)}>
                <CartIcon  />
            </Link>
            
            
        </div>}
        
    </div>
  )
}

export default Menu
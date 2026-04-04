import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

function LoginPage() {
  return (
    <div className='P-4 h-[calc(100vh-6rem)] md:h-[calc(100vh-9rem)] flex   items-center justify-center '>

      {/* BOX LOGIN */}
      <div className='h-full shadow-2xl rounded-md flex flex-col md:flex-row md:h-[70%]  md:w-full lg:w-[60%]  2xl:w-1/2 '>
        <div className='relative h-1/3 w-full  md:h-full md:w-1/2'>
           <Image src="/loginBg.png" alt="" fill className='object-cover' />
        </div>
       <div className='px-6 h-full flex  flex-col gap-6  mt-2  md:w-1/2'>
           <h1 className='text-xl font-bold '>Welcome Back</h1>
          <p className='text-sm text-gray-500'>Please login to your account or create a new one social buttons</p>

             <button className='flex p-2 rounded-md ring-1 ring-orange-300  gap-4  '>
                <Image src="/google.png" alt="Google Icon" width={20} height={20} />
                <span>Sign in with Google</span>
          
              </button>
          <button className='flex p-2 gap-4 rounded-md ring-1 ring-blue-300 '>
                <Image src="/facebook.png" alt="Facebook Icon" width={20} height={20} />
                <span>Sign in with Facebook</span>
          
          </button>
               <p>Have a problem?<Link href="/contact" className='text-blue-500 hover:underline'>Contact Us</Link></p>
      
        </div>

      </div>

    </div>
    
  )
}

export default LoginPage
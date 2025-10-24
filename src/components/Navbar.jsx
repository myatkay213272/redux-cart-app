import React from 'react'
import { CartIcon, Testing } from '../icons'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const amount = useSelector((store)=>store.cart.amount)
  console.log(amount)
  return (
    <nav className='bg-cyan-600 capitalize text-2xl 
    font-bold text-blue-50 py-5 px-5 flex justify-between'>
        <h3>redux toolkit</h3>
        <div className='relative flex cursor-pointer'>
          <CartIcon/>
          <div className='absolute -top-2 -right-2 text-xs text-white
          bg-blue-200 w-5 h-5 text-center flex items-center justify-center rounded-full'>
            <p>{amount}</p>
          </div>
        </div>
    </nav>
  )
}

export default Navbar
import React from 'react'
import {ChevronDown, ChevronUp} from '../icons'

const CartItem = ({id,title,img,price,amount}) => {
  return (
    <article className='w-2xl py-3 mx-auto grid grid-cols-2 '>

      <div className='flex gap-2'>
        <img src={img} alt={title} className='w-20 object-cover' />
        <div className='flex flex-col items-start capitalize tracking-widest'>
          <h4>{title}</h4>
          <h4 className='font-bold text-cyan-700'>${price}</h4>
          <button className='py-3 text-cyan-700'>remove</button>
        </div>
      </div>

      <div className='text-cyan-700'>
        <button>
          <ChevronUp/>
        </button>
        <p className='text-gray-800 font-bold'>{amount}</p>
        <button>
          <ChevronDown/>
        </button>
      </div>
    </article>

  ) 
}

export default CartItem
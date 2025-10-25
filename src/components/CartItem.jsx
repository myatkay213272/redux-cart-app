import React from 'react'
import {ChevronDown, ChevronUp} from '../icons'
import { useDispatch } from 'react-redux'
import { decrease, increase, removeItem } from '../feactures/cart/cartSlice'

const CartItem = ({id,title,img,price,amount}) => {

  const dispatch = useDispatch()

  return (
    <article className='w-2xl py-3 mx-auto grid grid-cols-2 '>

      <div className='flex gap-2'>
        <img src={img} alt={title} className='w-20 object-cover' />
        <div className='flex flex-col items-start capitalize tracking-widest'>
          <h4>{title}</h4>
          <h4 className='font-bold text-cyan-700'>${price}</h4>
          <button 
            className='py-3 text-cyan-700'
            onClick={()=>dispatch(removeItem(id))}
          >
            remove
          </button>
        </div>
      </div>

      <div className='text-cyan-700'>
        <button onClick={()=>dispatch(increase({id}))}>
          <ChevronUp/>
        </button>

        <p className='text-gray-800 font-bold'>{amount}</p>

        <button 
          onClick={()=>{
            if(amount === 1){
              dispatch(removeItem(id))
              return
            }
            dispatch(decrease({id}))
          }
          }>
          <ChevronDown/>
        </button>
      </div>
    </article>

  ) 
}

export default CartItem
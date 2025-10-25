import React from 'react'
import { useDispatch } from 'react-redux'
import {clearCart} from '../feactures/cart/cartSlice'
import {closeModal} from '../feactures/modal/modalSlice'

const Modal = () => {

    const dispatch = useDispatch()

  return (
   <aside className='fixed inset-0 bg-black/60 flex justify-center items-center z-50  shadow-2xl tracking-[0.15rem]'>
    <div className='bg-white capitalize rounded-lg shadow-xl p-8 text-center w-80'>
        <h4 className='text-sm font-semibold mb-6'>
            remove all item from your shopping cart?
        </h4>
        <div className='flex justify-around'>
            <button 
                type='button'
                className='border-2 border-sky-500 text-sky-800 px-4 py-1 
                uppercase text-xs font-bold hover:bg-sky-200 rounded'
                onClick={()=>{
                    dispatch(clearCart())
                    dispatch(closeModal())
                }}
            >
                confirm
            </button>
            <button 
                type='button'
                className='border-2 border-rose-500 text-rose-800 px-4 py-1 
                uppercase text-xs font-bold hover:bg-rose-200  rounded'
                onClick={()=>dispatch(closeModal())}
            >
                cancel
            </button>
        </div>
    </div>
   </aside>
  )
}

export default Modal
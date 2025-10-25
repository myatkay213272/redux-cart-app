import React from 'react'
import { useSelector ,useDispatch} from 'react-redux'
import CartItem from './CartItem'
import { clearCart } from '../feactures/cart/cartSlice'
import { openModal } from '../feactures/modal/modalSlice'

const CartContainer = () => {

    const dispatch = useDispatch()

    const {cartItem,total,amount} = useSelector((store)=>store.cart)

    if(amount < 1){
        return (
            <section>
                <header className='py-20 text-center'>
                    <h2 className='text-gray-800 uppercase font-bold text-4xl tracking-wider'>
                        your bag
                    </h2>
                    <h4 className='text-gray-400 py-7 tracking-[0.3rem] font-bold'>
                        is currently empty
                    </h4>
                </header>
            </section>
        )
    }    

  return (
    <section>
        <header  className='py-20 text-center'>
            <h2  className='text-gray-800 uppercase font-bold text-4xl tracking-wider'>
                your bag
            </h2>
        </header>
        <div className='text-center'>
            {cartItem.map((item)=>{
                return <CartItem key={item.id} {...item}/>
            })}
        </div>

        <footer className='py-20 px-5'>
            <hr  className='w-full  max-w-3xl h-1 mx-auto bg-gray-300 border-none mb-4'/>

            <h4 className="capitalize font-bold tracking-widest flex justify-between items-center 
            px-20 md:px-30 text-2xl mb-10 max-w-3xl mx-auto">
            <span>total</span>
            <span>${total.toFixed(2)}</span>
            </h4>


            <div className='text-center '>
                <button className='uppercase border-2 border-red-400 text-red-800  
                font-bold text-sm tracking-[0.2rem] px-5 py-1 hover:bg-red-200  transition-all rounded'
                onClick={()=>dispatch(openModal())}
                >
                    clear cart
                </button>
            </div>
        </footer>
    </section>
  )
}

export default CartContainer
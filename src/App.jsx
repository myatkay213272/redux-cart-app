import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import CartContainer from './components/CartContainer'
import { useDispatch, useSelector } from 'react-redux'
import { calculateTotals, getCartItems } from './feactures/cart/cartSlice'
import Modal from './components/Modal'

const App = () => {

  const {cartItem ,isLoading} = useSelector((store)=>store.cart)
  const {isOpen} = useSelector((store)=>store.modal)
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(calculateTotals())
  },[cartItem])

  useEffect(()=>{
    dispatch(getCartItems('random'))
  },[])

  if(isLoading) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    )
  }

  return (
    <main>
      {isOpen && <Modal/>}
      <Navbar/>
      <CartContainer/>
    </main>
  )
}

export default App
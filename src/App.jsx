import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import CartContainer from './components/CartContainer'
import { useDispatch, useSelector } from 'react-redux'
import { calculateTotals } from './feactures/cart/cartSlice'
import Modal from './components/Modal'

const App = () => {

  const {cartItem} = useSelector((store)=>store.cart)
  const {isOpen} = useSelector((store)=>store.modal)
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(calculateTotals())
  },[cartItem])

  return (
    <main>
      {isOpen && <Modal/>}
      <Navbar/>
      <CartContainer/>
    </main>
  )
}

export default App
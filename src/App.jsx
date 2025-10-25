import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import CartContainer from './components/CartContainer'
import { useDispatch, useSelector } from 'react-redux'
import { calculateTotals } from './feactures/cart/cartSlice'

const App = () => {

  const {cartItem} = useSelector((store)=>store.cart)
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(calculateTotals())
  },[cartItem])

  return (
    <main>
      <Navbar/>
      <CartContainer/>
    </main>
  )
}

export default App
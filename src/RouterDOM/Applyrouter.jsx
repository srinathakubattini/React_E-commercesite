import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Products from '../pages/Products';
import Cart from '../pages/Cart';
import Userform from '../pages/Userform';

export function Applyrouter() {
  return (
    <>
         <Routes>
            <Route path='/Home' element={<Home/>} />
            <Route path='/products' element={<Products/>} />
            <Route path='/cart' element={<Cart/>} />
            <Route path='/' element={<Userform/>} />
         </Routes>      
    </>
    )
}
export default Applyrouter;
import React from 'react'
import "./Add_to_cart.css"
import SingleProduct from '../../SingleProduct';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useCartContext } from '../../../../Context/CartContext';
import Toggle from './Toggle';
import { Button } from 'react-bootstrap';

function Add_to_cart({product}) {
    const { id, stock } = product;
    const [Quantity, setQuantity] = useState(1)
    const setDecrease = () => {
      Quantity > 1 ? setQuantity(Quantity -1) : setQuantity(1);
    };
    const setIncrease = () => {
      Quantity < stock ? setQuantity(Quantity + 1) : setQuantity(stock);
    };
    
    const {Addtocart, } = useCartContext();
  return (
    <>
        
    <Toggle Quantity={Quantity}  
            setDecrease={setDecrease} 
            setIncrease={setIncrease}/>

      {/* button */}
      <div className='my-3'>
        <NavLink to="/Cart" onClick={() => Addtocart(id, Quantity, product)}>
          <Button variant="primary" >Add To Cart</Button>
        </NavLink>
      </div>

      
    </>
  )
}


export default Add_to_cart
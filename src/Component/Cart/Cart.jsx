import React from 'react'
import "./Cart.css"
import { useCartContext } from '../../Context/CartContext'
import Cartitem from './CartComponent/Cartitem';
import { NavLink } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { useCurrencyContext } from '../../Context/CurrencyContext';

function Cart() {
  const {Cart, ClearCart, Total_Amount, Shipping_Fee} = useCartContext();
  console.log(Cart);
  const { rate, currencyloading } = useCurrencyContext();
  if (Cart.length === 0) {
    return <div className='d-flex justify-content-center empty '>
      <h1>No Item in Cart</h1>
    </div>
  }
  
  return (
    <>
<table className="table align-middle text-center ">
  <thead className='my-5'>
    <tr>
      <th>Item</th>
      <th>Price</th>
      <th className="d-none d-md-table-cell">Quantity</th>
      <th className="d-none d-md-table-cell">Total Price</th>
      <th className='my-5'>Remove</th>
    </tr>
  </thead>

  <tbody>
    {Cart.map((CurrEle) => (
      <Cartitem key={CurrEle.id} {...CurrEle} />
    ))}
  </tbody>
</table>

<div className='container d-flex justify-content-between my-5'>
  <NavLink to="/products">
    <Button variant="primary"> CONTINUE SHOPING</Button>
  </NavLink>
  <Button onClick={ClearCart} variant="danger">Clear Cart</Button>
</div>   

<div className="d-flex container justify-content-end  ">
      <div className='total_description mb-5'>
        <div className='total d-flex flex-row gap-5'> 
          <p>Subtotal:-  </p>
          <p > {(Total_Amount * rate).toFixed(2)}₹</p>
          
        </div>
        <div className='total d-flex flex-row gap-3'>
          <p>Shipping Fee:- </p>
          <p>{Shipping_Fee}₹</p>
          
        </div>
        <hr />
        <div className='total d-flex flex-row gap-4'>
          <p>Total Price:- </p>
          <p>{(Total_Amount * rate+Shipping_Fee).toFixed(2)}₹</p>
          
        </div>
      </div>
      </div>
    </>
  )
}

export default Cart
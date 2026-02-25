import React from 'react'
import "./Cartitem.css"
import { useCurrencyContext } from '../../../Context/CurrencyContext';
import { FaTrash } from 'react-icons/fa6';
import { useCartContext } from '../../../Context/CartContext';
import Toggle from '../../SingleProduct/SingleProductComponent/AddToCart/Toggle';

function Cartitem({id, Quantity, image, price, title}) {
    const {remove, setDecrease, setIncrease} = useCartContext();
    const { rate, currencyloading } = useCurrencyContext();
    // setDecrease = () => {
    //   // Quantity > 1 ? setQuantity(Quantity -1) : setQuantity(1);
    // };
    // setIncrease = () => {
    //   // Quantity < stock ? setQuantity(Quantity + 1) : setQuantity(stock);
    // };
  return (
    <tr>
      <td>
        <img src={image} alt="" width="70" />
      </td>
      <td className="d-none d-md-table-cell">₹ {(price * rate).toFixed(2)}</td>
      <td className='d-flex item-align-center justify-content-center'>
        <Toggle Quantity={Quantity}  
            setDecrease={() => setDecrease(id)} 
            setIncrease={() => setIncrease(id)}/>
      </td>
      <td className="d-none d-md-table-cell">₹ {(price * rate * Quantity).toFixed(2)}</td>
      <td>
        <FaTrash onClick={() => remove(id)} />
      </td>
    </tr>
  )
}



export default Cartitem
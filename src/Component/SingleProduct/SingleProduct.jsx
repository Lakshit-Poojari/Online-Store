import React from 'react'
import "./SingleProduct.css"
import { useParams } from 'react-router-dom'
import Data from "../../../data.json"
import { useProductContext } from '../../Context/ProductContext'
import Navigation from './SingleProductComponent/Navigation/Navigation'
import { CiDeliveryTruck } from "react-icons/ci";
import { TbReplace } from "react-icons/tb";
import { MdOutlineLocalShipping } from "react-icons/md";
import { RiSecurePaymentLine } from 'react-icons/ri'
import Rating from './SingleProductComponent/Rating/Rating'
import { useCurrencyContext } from '../../Context/CurrencyContext'
import Add_to_cart from './SingleProductComponent/AddToCart/Add_to_cart'

function SingleProduct() {
  const { rate, currencyloading } = useCurrencyContext();

  // const { SingleProduct, SingleLoading, getSingleProduct } = useProductContext();
  const { id } = useParams();
  // console.log(id);
  const singleProduct = Data.find(
    (item) => item.title === id
  );

  // console.log("Single Product:", singleProduct);

  const { title, brand, availabilityStatus, rating, thumbnail, price, stock, description, discountPercentage, category } = singleProduct;

  return (
    <>
      <div className='my-5 Product_main'>
        <div>
          <Navigation title={title}></Navigation>
        </div>
        <div className='Product my-5'>
          <div className='row'>
            <div className='Product_Image col-12 col-lg-6'>
              <img src={thumbnail} alt="" className='prod_img' /></div>
            <div className='Product_Detail mx-5 col-12 col-lg-6'>
              <div><h3>{title}</h3></div>
              <div>{brand}</div>
              <div>{category.charAt(0).toUpperCase() + category.slice(1)}</div>
              <Rating rating={rating}></Rating>
              <div>MRP:<del>{(price * rate).toFixed(2)}</del> ₹<br />Deal of the day: {(price * rate - (price * rate * discountPercentage) / 100).toFixed(2)} ₹ </div>
              <div>{description}</div>
              <div className="react_icon_main container-fluid">
                <div className='row'>
                  <div className="react_icon_item col-6 col-lg-3">
                    <CiDeliveryTruck className="icons" />
                    <p>Free Delivery</p>
                  </div>

                  <div className="react_icon_item col-6 col-lg-3">
                    <TbReplace className="icons" />
                    <p>Easy Replacement</p>
                  </div>

                  <div className="react_icon_item col-6 col-lg-3">
                    <MdOutlineLocalShipping className="icons" />
                    <p>Fast Shipping</p>
                  </div>

                  <div className="react_icon_item col-6 col-lg-3">
                    <RiSecurePaymentLine className="icons" />
                    <p>Secure Payment</p>
                  </div>
                </div>
              </div>
              <hr style={{ backgroundColor: 'black', height: '2px', border: 'none', margin: '0px' }} />
              <div>Available Stock: {stock}</div>
              <div className='add_to_cart'>
              {stock > 0 && <Add_to_cart product = {singleProduct}/>}
             
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default SingleProduct
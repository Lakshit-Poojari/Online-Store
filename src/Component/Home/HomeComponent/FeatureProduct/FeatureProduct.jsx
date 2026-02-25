import React from 'react'
import "./FeatureProduct.css"
import { useProductContext } from '../../../../Context/ProductContext'
import { NavLink } from 'react-router-dom';
import { useCurrencyContext } from '../../../../Context/CurrencyContext';
import GridClickBait from '../../../../ClickBait/GridClickBait/GridClickBait';


function FeatureProduct() {
  const{ Loading, FeaturedProduct } = useProductContext();
  const { rate, currencyloading } = useCurrencyContext();

  if (currencyloading) 
    return <p>Loading price...</p>;

  if (Loading) {
    return <div>....loading</div>
  }

  return (
    <>   
      <div className='  '>
        <div className='container product_main'>
          <div className='text_content'>
            <p>CHECK NOW</p>
            <h2>Our Feature Services</h2>
          </div>
        </div>
          <GridClickBait product = {FeaturedProduct}/>
      </div>    
    </>
  )
}

export default FeatureProduct
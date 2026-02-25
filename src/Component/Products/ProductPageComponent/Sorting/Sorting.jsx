import React from 'react'
import "./Sorting.css"
import Sort from './SortingComponent/Sort/Sort'
import ProductAvailable from './SortingComponent/ProductAvailable/ProductAvailable'
import Dropdown from './SortingComponent/Dropdown/Dropdown'

function Sorting({product}) {
  //  console.log(product.length);
  
  return (
    <>
      <div className='d-flex align-items-center justify-content-between gap-3 mb-4'>
        <Sort/>
        <ProductAvailable/>
        <Dropdown/>
      </div>
    </>
  )
}

export default Sorting
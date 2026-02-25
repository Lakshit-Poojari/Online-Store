import React from 'react'
import "./ProductAvailable.css"
import { useFilterContext } from '../../../../../../Context/FilterContext';

function ProductAvailable() {
  const { Filter_Products } = useFilterContext();
  // console.log(Filter_Products);
  
  return (
    <div>Product Available: {Filter_Products.length}</div>
  )
}

export default ProductAvailable
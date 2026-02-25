import React from 'react'
import "./Products.css"

import Sorting from './ProductPageComponent/Sorting/Sorting';
import Filter from './ProductPageComponent/Filter/Filter';
import ProductPage from './ProductPageComponent/ProductPage/ProductPage';
import { useFilterContext } from '../../Context/FilterContext';

function Products() {
  const { Filter_Products } = useFilterContext();

  return (
    <>
      <div className='container product_main my-5'>
        <div className='row'>
          <div className='filter col-12 col-lg-2 mb-5'>
            <Filter/>
          </div>
          <div className='product_view_sorting col-12 col-lg-10 mb-5' >
            <Sorting product = {Filter_Products} />
            <ProductPage/>
          </div>
        </div>
      </div>
    </>
  )
}

export default Products
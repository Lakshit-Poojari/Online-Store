import React from 'react'
import "./ProductPage.css"
import { useFilterContext } from '../../../../Context/FilterContext';
import GridView from './ProductViewComponent/GridView/GridView';
import ListView from './ProductViewComponent/ListView/ListView';

function ProductPage() {
  const { Filter_Products, Grid_View } = useFilterContext();

  if (Grid_View) {
    return <GridView product = {Filter_Products}/>
  }

  if (!Grid_View) {
    return <ListView product = {Filter_Products}/>
  }

}

export default ProductPage
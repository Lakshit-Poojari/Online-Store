import React from 'react'
import "./GridView.css"
import GridClickBait from '../../../../../../ClickBait/GridClickBait/GridClickBait'
import { useFilterContext } from '../../../../../../Context/FilterContext';

function GridView({product}) {
  const { Filter_Products, setgridview } = useFilterContext();
  return (
    <>
        <GridClickBait product = {Filter_Products}/>
    </>
  )
}

export default GridView
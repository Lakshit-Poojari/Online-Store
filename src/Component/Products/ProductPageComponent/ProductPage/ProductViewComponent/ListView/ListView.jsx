import React from 'react'
import "./ListView.css"
import ListClickBait from '../../../../../../ClickBait/ListClickBait/ListClickBait'
import { useFilterContext } from '../../../../../../Context/FilterContext';
import { useCurrencyContext } from '../../../../../../Context/CurrencyContext';

function ListView({}) {
  
  return (
    <>
      <ListClickBait />
    </>
  )
}

export default ListView
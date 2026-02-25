import React from 'react'
import "./Sort.css"
import { BsFillGridFill, BsList } from 'react-icons/bs'
import { useFilterContext } from '../../../../../../Context/FilterContext';

function Sort() {

    const{setgridview, setlistview, Grid_View} = useFilterContext();
  return (
    <>
        <div className='d-flex gap-2'>
            <button className={Grid_View? "Active sorting": "sorting"} onClick={setgridview}><BsFillGridFill /></button>
            <button className={!Grid_View? "Active sorting": "sorting"} onClick={setlistview}><BsList /></button>
        </div>
    </>
  )
}

export default Sort
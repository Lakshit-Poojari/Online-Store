import React from 'react'
import "./Dropdown.css"
import { useFilterContext } from '../../../../../../Context/FilterContext'

function Dropdown() {
  const{sorting} = useFilterContext();
  return (
    <>
      <div className='dropdown col-4 justify-content-between'>
        <form action="#">
          <label htmlFor="sorting">
            <select name="sort" id="sort" onChange={sorting}>
              <option value="lowest">Price (lowest)</option>
              <option value="" disabled></option>
              <option value="highest">Price (highest)</option>
              <option value="" disabled></option>
              <option value="a-z">Name(a-z) </option>
              <option value="" disabled></option>
              <option value="z-a">Name(z-a)</option>
            </select>
          </label>
        </form>
      </div>
    </>
  )
}

export default Dropdown
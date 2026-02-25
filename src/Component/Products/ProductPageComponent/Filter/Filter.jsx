import React from 'react'
import "./Filter.css"
import { useFilterContext } from '../../../../Context/FilterContext'
import { useCurrencyContext } from '../../../../Context/CurrencyContext';

function Filter() {

  const{search, 
        Filters :{text, category,MaxPrice, MinPrice, price}, 
        All_Products, clearfilter } = useFilterContext();

  const { rate, currencyloading } = useCurrencyContext();

  const getuniquedata = (data, property) =>{
    let NewValue = data.map((item) => {
      return item[property]
    })
    return NewValue = ["All", ...new Set(NewValue)];
    
  }
  const UniqueData = getuniquedata(All_Products, "category")
  return (
    <>
      <div >
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" 
                  placeholder='SEARCH PRODUCT' 
                  className='form-control' 
                  name='text' 
                  value={text} 
                  onChange={search}/>
        </form>

        <div className='my-5'>
          <div>
            Category
          </div>
          <div className='d-flex flex-column'>
            {UniqueData?.map((item, index) => {
              return <button key = {index} 
              type='button' name="category"
              value={item} className='category-btn my-1'
              onClick={search}>{item.charAt(0).toUpperCase() + item.slice(1)}</button>
            })}
          </div>
        </div>

        <div className='my-3'> 
          <div>
            <h4 className='mb-2'>Price</h4>
          </div>
          <div>
           <p>₹ {(price * rate).toFixed(2)}</p>
          </div>
          <div>
            <input type="range" name='price' max={MaxPrice} min={MinPrice} value={price}  onChange={search}/>
          </div>
        </div>

        <div>
          <button className='clear-btn p-3' onClick={clearfilter}>Clear Filter</button>
        </div>
      </div>
    </>
  )
}

export default Filter
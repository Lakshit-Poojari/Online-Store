import React from 'react'
import "./ListClickBait.css"
import { useCurrencyContext } from '../../Context/CurrencyContext';
import { useFilterContext } from '../../Context/FilterContext';
import { NavLink } from 'react-router-dom';
import Rating from '../../Component/SingleProduct/SingleProductComponent/Rating/Rating';

function ListClickBait({}) {
    const { Filter_Products, setgridview } = useFilterContext();
    const { rate, currencyloading } = useCurrencyContext();
    
  return (

    <div className="container">
        <div className="row g-3">
            {Filter_Products?.map((item) => (
            <div className="col-12" key={item.id}>
                <div className="card p-2">
                    <NavLink to={`/singleproduct/${item.title}`} className="text-decoration-none" >
                        <div className="row align-items-center">
                            <div className="col-12 col-md-4 col-lg-4 d-flex align-items-center justify-content-center">
                                <img src={item.thumbnail} alt={item.title} className="prod_img" />
                            </div>
                            <div className="col-12 col-md-8 col-lg-8">
                                <div className="align-items-center">
                                    <p className="m-0 fw-semibold">{item.title}</p>
                                    <p className="m-0 fw-semibold">{item.description}</p>
                                    <p className="m-0 fw-semibold">{item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p><br />
                                    <Rating rating={item.rating}></Rating>
                                    <p className="m-0"> ₹{(Number(item.price * rate)).toFixed(2)}</p>
                                </div>
                            </div>
                        </div>
                </NavLink>
                </div>
            </div>
            ))}
        </div>
    </div>

  )
}

export default ListClickBait
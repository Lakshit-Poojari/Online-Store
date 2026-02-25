import React from 'react'
import "./GridClickBait.css"
import { NavLink } from 'react-router-dom'
import { useCurrencyContext } from '../../Context/CurrencyContext';

function GridClickBait({product}) {
  const { rate, currencyloading } = useCurrencyContext();
  // console.log(product);
  

  return (
    <div className="container my-5 clickbait">
      <div className="row clickbait_row g-4">
        {product?.map((item) => (
          <div className="col-12 col-md-6 col-lg-4" key={item.id} >
            <NavLink to={`/singleproduct/${item.title}`} className="text-decoration-none" >
              <div className="card h-100 main_card">
                <figure className="prod_img">
                  <img src={item.thumbnail} alt={item.title} className="imgs" />
                  <figcaption className="category px-3"> {item.category.charAt(0).toUpperCase() + item.category.slice(1)}  </figcaption>
                </figure>

                <div className="card_data d-flex justify-content-between p-3">
                  <p className="m-0 text-dark">{item.title}</p>
                  <p className="m-0 text-dark"> ₹ {(item.price * rate - (item.price * rate * item.discountPercentage) / 100).toFixed(2)}</p>
                </div>
              </div>
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GridClickBait
import React from 'react'
import "./Service.css"
import { TbTruckDelivery } from "react-icons/tb";
import { GiReceiveMoney } from "react-icons/gi";
import { BiShieldQuarter } from "react-icons/bi";
import { RiSecurePaymentLine } from "react-icons/ri";

function Service() {
  return (
    <>
      <div className='container service-main my-5'>
        <div className='row service-row'>
          <div className='col-12 col-md-4 col-lg-4 service-content service'>
            <div>
              <TbTruckDelivery className='service-icon'/>
            </div>
            <div>
              <h5>Super Fast and Free Delivery</h5>
            </div>
          </div>
          <div  className='col-12 col-md-4 col-lg-4 service service_2'>
            <div className='service-content col_2'>
              
                <BiShieldQuarter className='service-icon' />
              
              
                <h5>Non-contact Shipping</h5>
              
            </div>
            <div className='service-content  col_2'>
              <div>
                <GiReceiveMoney className='service-icon' />
              </div>
              <div>
                <h5>Money-back Guaranteed</h5>
              </div> 
            </div>
          </div>
          <div  className='col-12 col-md-4 col-lg-4 service service-content'>
            <div>
              <RiSecurePaymentLine className='service-icon' />
            </div>
            <div>
              <h5>Super Secure Payment System</h5>
            </div>
          </div>
        </div>     
      </div>
    </> 
  )
}

export default Service
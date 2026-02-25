import React from 'react'
import "./TrustedPartner.css"
import zeina from "../../../../assets/Images/zeina.png"
import circle from "../../../../assets/Images/circle.png"
import heart from "../../../../assets/Images/heart.png"
import logic from "../../../../assets/Images/logic.png"
import chartz from "../../../../assets/Images/chartz.png"

function TrustedPartner() {
  return (
    <>
      <div className='container-fluid compan_main mt-5'>
            <div className='company_heading mt-5'>
                <h3 className='pt-5'>Trusted By 1000+ Companies</h3>
            </div>
            <div className='container mt-5'>

                <div className='row company pb-5'>
                    <div className='col-lg-2 col-md-4 col-sm-6'>
                        <img src={zeina} alt="zeina" />
                    </div>
                    <div className='col-lg-2 col-md-4 col-sm-6'>
                        <img src={circle} alt="circle" />
                    </div>
                    <div className='col-lg-2 col-md-4 col-sm-6'>
                        <img src={logic} alt="logic" />
                    </div>
                    <div className='col-lg-2 col-md-4 col-sm-6'>
                        <img src={heart} alt="heart" />
                    </div>
                    <div className='col-lg-2 col-md-4 col-sm-6'>
                        <img src={chartz} alt="chartz" />
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default TrustedPartner
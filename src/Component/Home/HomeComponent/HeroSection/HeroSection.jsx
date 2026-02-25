import React from 'react'
import "./HeroSection.css"
import { Button, Figure } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import family from "../../../../assets/Images/store_family.jpg"

function HeroSection({name}) {

  return (
    <>
      <div className='container hero-main my-5'>
        <div className='row hero'>
          <div className='text text-center my-5'>
            <p>Welcome to</p>
            <h3>{name}</h3>
            <p className='text-para my-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias atque temporibus veniam
               doloribus libero ad error omnis voluptates animi! Suscipit sapiente.</p>
            <NavLink to="/products" className="mb-5" ><Button>Shop Now</Button></NavLink>
          </div>
          <div className='img my-5'>
            <Figure>
              <img src={family} alt="family" className='family_photo'/>
            </Figure>
            <div className='bgcolor'></div>
          </div>
        </div>
      </div>   
    </>
  )
}

export default HeroSection
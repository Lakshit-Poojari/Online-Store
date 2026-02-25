import React from 'react'
import "./Home.css"
import HeroSection from '../Home/HomeComponent/HeroSection/HeroSection'
import FeatureProduct from '../Home/HomeComponent/FeatureProduct/FeatureProduct'
import Service from './HomeComponent/Service/Service'
import TrustedPartner from './HomeComponent/TrustedPartner/TrustedPartner'

function Home() {
  return (
    <>
      <HeroSection name= "Online Store"/>
      <FeatureProduct/>
      <Service/>
      <TrustedPartner/>
    </>
  )
}

export default Home
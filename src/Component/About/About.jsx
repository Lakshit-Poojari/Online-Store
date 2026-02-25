import "./About.css"
import HeroSection from '../Home/HomeComponent/HeroSection/HeroSection'
import {  useProductContext } from '../../Context/ProductContext'

function About() {
  const {myname} = useProductContext()
  return (
    <>
    {myname}
      <HeroSection   name= "Online Ecommerce"></HeroSection>
    </>
  )
}

export default About
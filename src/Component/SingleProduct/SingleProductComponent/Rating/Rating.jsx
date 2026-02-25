import React from 'react'
import "./Rating.css"
import { FaRegStar } from 'react-icons/fa6'
import { FaStar, FaStarHalfAlt } from 'react-icons/fa'

function Rating({rating}) {

    const StarRating = Array.from({length:5},(elem, index) =>{
        let number =index + 0.5;
        return(
            <span key={index}>
                {rating >= index + 1 ?(
                    <FaStar/>
                ): rating >= number ?(
                <FaStarHalfAlt/>
                ):(
                <FaRegStar/>
                )}
            </span>
        )
    })
  return (
    <>
      {StarRating} 
    </>
  )
}

export default Rating
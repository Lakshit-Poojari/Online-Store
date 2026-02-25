import React from 'react'
import "./ErrorPage.css"
import { Button } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

function ErrorPage() {
  return (
    <div className='Error text-center my-5'>
      <h1>404</h1>
      <h2 className='my-3'>UH OH! You're lost.</h2>
      <p>The page you are looking for does not exist. How you got here is a mystery. <br /> But you can click the button below to go back to the homepage.</p>
      <NavLink to="/">
        <Button  className='error-btn mb-5 mt-2 p-3'>Go To Home Page</Button>
      </NavLink>
      
    </div>
  )
}

export default ErrorPage
import React from 'react'
import "./Navigation.css"
import { NavLink } from 'react-router-dom'

function Navigation({title}) {
  return (
    <div>
        <p>
            <NavLink to="/">Home </NavLink><span>/ {title}</span>
        </p>
    </div>
  )
}

export default Navigation
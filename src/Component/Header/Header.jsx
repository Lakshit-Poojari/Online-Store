import React from 'react'
import "./Header.css"
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from 'react-router-dom'
import OnlineStoreLogo from  "../../assets/Images/OnlineStore.png"
import Button from 'react-bootstrap/Button';
import { FiShoppingCart } from "react-icons/fi";
import { useCartContext } from '../../Context/CartContext';
import { useAuth0 } from "@auth0/auth0-react";

function Header() {
    const {user, loginWithRedirect,logout,isAuthenticated } = useAuth0();
    const {Total_Item} = useCartContext();
    console.log(user);
    
  return (
    <>
        <Navbar expand="lg" className="header-main mb-5">
            <Container>
                <Navbar.Brand as={NavLink} to="/">
                    <img src={OnlineStoreLogo} alt="OnlineStoreLogo" height="40" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar" />
                <Navbar.Collapse id="main-navbar">
                    <Nav className="ms-auto nav-list">
                        <Nav.Link as={NavLink} to="/" className='Nav-link'>Home</Nav.Link>
                        <Nav.Link as={NavLink} to="/about" className='Nav-link'>About</Nav.Link>
                        <Nav.Link as={NavLink} to="/products" className='Nav-link'>Products</Nav.Link>
                        <Nav.Link as={NavLink} to="/contact" className='Nav-link'>Contact</Nav.Link>
                        {
                            isAuthenticated && <p className='Nav-link nick'>{user.nickname.charAt(0).toUpperCase()+user.nickname.slice(1)}</p>
                        }
                        {
                            isAuthenticated ?  <Button  onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}  
                        variant="info">Log Out</Button>:<Button onClick={() => loginWithRedirect()}  variant="info">Log In</Button>
                      
                        }
                         
                        <Nav.Link as={NavLink} to="/cart" >
                            <FiShoppingCart className='cart-icon position-relative'/>
                                <span className="cart-badge">
                                    {Total_Item}
                                </span>
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </>
  )
}

export default Header
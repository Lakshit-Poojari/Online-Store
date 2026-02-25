import React from 'react'
import "./Footer.css"
import { Button } from 'react-bootstrap'
import { FaInstagram, FaFacebookF} from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { NavLink } from 'react-router-dom';

function Footer() {
  return (
    <>
      <div className='footer-main '>
        <div className='floats '>
          <div className='float-text '>
            <p>Ready to get started?<br /> Talk to us today</p>
          </div>
          <div className='float-btn'>
            <NavLink to = "/contact">
              <Button>Get Started</Button>
            </NavLink>
          </div>
        </div>
        <div className='statics mt-5'>
          <div className='container mt-5'>
            <div className='row static-row my-5  m-0 px-5'>
              <div className='col-12 col-md-6 col-lg-3 texts mt-4  px-2'>
                <h3>Thapa Technical</h3>
                <p className='my-4'>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
              </div>
              <div className='col-12 col-md-6 col-lg-3 texts mt-4 px-2'>
                <h3>Subscribe to get important updates</h3>
                <div>
                  <form action="">
                    <input type="email" className='form-control' placeholder='Email' /><br /><br />
                    <Button>Subscribe</Button>
                  </form>
                </div>
              </div>
              <div className='col-12 col-md-6 col-lg-3 texts mt-4 px-2 '>
                <h5>Follow Us</h5>
                <div className='main-icon'>
                  <a href="https://www.instagram.com/" className='icon-border'>
                    <div >
                      <FaInstagram className='icon'/>
                    </div>
                  </a>
                  <a href="https://www.youtube.com/" className='icon-border'>
                    <div>
                      <FaYoutube className='icon'/>                   
                    </div>
                  </a>
                  <a href="https://www.facebook.com/" className='icon-border'>
                    <div>
                      <FaFacebookF className='icon'/>
                    </div>
                  </a>
                </div>
              </div>
              <div className='col-12 col-md-6 col-lg-3 texts mt-4 px-2 '>
                <h5>Call Us</h5>
                <p>+91 12345678978</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Footer
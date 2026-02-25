import React from 'react'
import "./Contact.css"
import { Button } from 'react-bootstrap'
import { useAuth0 } from '@auth0/auth0-react';


function Contact() {
  const {user, loginWithRedirect,logout,isAuthenticated } = useAuth0();
  return (
    <>
      <div className='container-fluid my-5'>
        <div>
          <h3 className='text-center'>Contact Page</h3>
        </div>
        <div>
          <iframe className='my-5' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.
          4622797595434!2d77.23236269578742!3d28.6127437342865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.
          1!3m3!1m2!1s0x390ce2d111a67a65%3A0x854b6b1b74814f95!2sNational%20War%20Memorial!5e1!3m2!1sen!2sin!4v1766227240000!5m2!1sen!2sin" 
          width="100%" height="300" style={{border:0}}
          allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
        {isAuthenticated ? (
  <div>
    <form className="form">

      <input
        type="text"
        placeholder="USERNAME"
        className="input form-control"
        value={user?.nickname}
        readOnly
      />

      <br /><br />

      <input
        type="email"
        placeholder="Email"
        className="input form-control"
        value={user?.email || ""}
        readOnly
      />

      <br /><br />

      <textarea
        name="User_Message"
        placeholder="ENTER YOUR MESSAGE"
        className="input form-control"
        required
      />

      <br />

      <Button variant="primary" className="btn mb-5">
        SUBMIT
      </Button>

    </form>
  </div>
) : (
  <Button onClick={() => loginWithRedirect()}>
    Login to Continue
  </Button>
)}
      </div>
    </>
  )
}

export default Contact
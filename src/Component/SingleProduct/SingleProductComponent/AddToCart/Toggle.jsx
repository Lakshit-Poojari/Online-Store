import React from 'react'
import { useState } from 'react';
import { Button } from 'react-bootstrap';
import { FaMinus, FaPlus } from 'react-icons/fa';

function Toggle({Quantity,  
            setDecrease, 
            setIncrease}) {
    
    
  return (
    <div className='py-5'>
              <div className='quantity d-flex flex-row gap-4'>
        <Button className='button'variant="primary"  onClick={() => setDecrease()}><FaMinus/></Button>
        <h5>{Quantity}</h5>
        <Button className='button' variant="primary"  onClick={() => setIncrease()}><FaPlus/></Button>
      </div>
    </div>
  )
}

export default Toggle
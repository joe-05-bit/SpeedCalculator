import React, { useState } from 'react'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Button from 'react-bootstrap/Button';

function Calculator() 
     {
  const [Speed , setSpeed ] = useState('');
  const [Distance, setDistance] = useState('');
  const [Time, setTime] = useState(null);
  const handleDistance = (event) => {
       setDistance(event.target.value);
  };
 const handleTime = (event) => {
       setTime(event.target.value);
 };
    const CalculateSpeed=()=>
    {
      const speed = Distance / Time;
      setSpeed(speed);
    }
  return (
    <div  className="d-flex justify-content-center align-items-center vh-100 ">
     <div className="d-flex flex-column  align-items-center gap-3">
       <div className='flex-row'>
       <FloatingLabel>Distance:</FloatingLabel>
        <input  border="primary"type="text" placeholder="Enter the Distance" value={Distance} onChange={handleDistance} />
        </div>
        <div className='flex-row'>
        <FloatingLabel>Time:</FloatingLabel>
        <input  border="primary" type="text" placeholder="Enter the Time" value = {Time} onChange={handleTime}/>
        </div>
        <div className='flex-column'>
        <Button onClick ={CalculateSpeed} color='dark' className='me-3'>Caculate</Button>
        </div>
        <h5 inpi='text-4xl'>
        Speed: {Speed}
      </h5>
    </div>
    </div>
  )
}

export default Calculator

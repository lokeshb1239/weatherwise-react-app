import React from 'react'

export default function Home() {
  return (
    <div>
      <div className='d-flex justify-content-center bg-white content-container' style={{height: "500px"}}>
        <div className='align-self-center' style={{color: "black"}}>
            <h1 className='brand-font d-inline pe-3'>WeatherWise</h1>
            <i className='fa fa-cloud fa-3x'></i>
            <p>Smart Weather Forecast</p>
        </div>
      </div>
    </div>
  )
}

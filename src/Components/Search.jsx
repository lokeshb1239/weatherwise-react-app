import React from 'react'

export default function Search(props) {
  return (
    <div className='row'>
        <div className='col-lg-5'>
            <div className='form-group'>
                <label htmlFor="">Type City Name</label>
                <input type="text" className='form-control' name='city' id='city'
                aria-describedby='helpId' placeholder='' value={props.city} onChange={props.change} />
            </div>
        </div>
        <div className='col-lg-1 text-center'>
            <label htmlFor=""></label>
            <h5>Or</h5>
        </div>
        <div className='col-lg-5'>
            <div className='form-group'>
                <label htmlFor="">Get Co-Ordinate</label>
                <button className='btn fa fa-crosshairs' onClick={props.getLocation}></button>
                 <div className="row align-items-center">

                     <div className="col-6 d-flex">
                          <span className="input-group-text bg-dark text-white py-2 px-2"> Lat : </span>

                         <input
                          type="number"
                          className="form-control"
                          step="any" name='lat' value={props.lat} onChange={props.change}/>
                     </div>

                     <div className="col-6 d-flex">
                          <span className="input-group-text bg-dark text-white py-2 px-2">Lon : </span>

                         <input
                          type="number"
                          className="form-control"
                          step="any" name='lon' value={props.lon} onChange={props.change}/>
                     </div>

                 </div>
            </div>
        </div>
        <div className='col-lg-2'>
            <label htmlFor="">Search</label>
            <button className='btn btn-primary w-100' onClick={props.search}><i className="fa-solid fa-magnifying-glass"></i></button>
        </div>
    </div>
  )
}

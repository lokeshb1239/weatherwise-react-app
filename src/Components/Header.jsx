import React from 'react'
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

export default function Header() {
  return (
    <div>
      <nav className='navbar navbar-expand-sm navbar-dark bg-dark'>
        <div className="container">
            <NavLink className='navbar-brand' to="/">
                Weather App <i className='fa-solid fa-cloud'></i>
            </NavLink>
            <button className='navbar-toggler d-lg-none' type='button' data-toggle="collapse"
                    data-target="#collapsibleNavId"
                    aria-controls="collapsibleNavId"
                    aria-expanded="false"
                    aria-label="Toggle navigation">
                    <span className='navbar-toggler-icon'></span>
            </button>
            <div className='collapse navbar-collapse' id='collapsibleNavId'>
                <ul className='navbar-nav ms-auto'>
                    <li className='nav-item active'>
                        <NavLink
                            to="/"
                            className={({isActive}) =>
                            isActive ? "nav-link active" : "nav-link"}>
                                Home <i className="fa-solid fa-house"></i>
                            </NavLink>
                    </li>
                    <li className='nav-item'>
                       <NavLink to="/weather" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
                       Weather <i className="fa-solid fa-cloud"></i>
                       </NavLink>
                    </li>
                </ul>
            </div>
        </div>  
      </nav>
    </div>
  )
}

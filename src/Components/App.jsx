import React, { Component } from 'react'
import Header from './Header'
import Home from './Home'
import Weather from './Weather'
import { BrowserRouter as Router, Routes,  Navigate, Route } from "react-router-dom";


 class App extends Component {
  render() {
    return (
      <div className='container-fluid p-0'>
        <Router>
          <Header />
          <Routes>
             <Route path="/" element={<Home></Home>}></Route>
             <Route path="/Weather" element={<Weather></Weather>}></Route> 
          </Routes>
        </Router>
       
      </div>
    )
  }
}

export default App;

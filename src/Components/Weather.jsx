import React, { Component } from 'react'
import Search from './Search'
import Result from './Result'
import axios from 'axios';
import Recent from './Recent';

 class Weather extends Component {
  constructor(props) {
    super(props);
  
    this.state = {
       lat: "",
       lon: "",
       weatherData: null,
       city: "",
       isSearched: false,
       recent: [],
    };
  }

  changeHandler = (event) => {
     console.log(event.target.name, event.target.value);
    const name = event.target.name;
    if(name === "city"){
      this.setState({city: event.target.value});
    }else if(name === "lat"){
      this.setState({lat: event.target.value});
    }else if(name === "lon"){
      this.setState({lon: event.target.value});
    }
  };

  researchHandler = (lat, lon) => {
    //console.log(lat,lon);
    this.setState({ weatherData: null}, () =>{
       this.setState({lat, lon}, () => {
       axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`
      )
      .then((result) => {
        this.setState({
          city: result.data.name,
          lat: result.data.coord.lat,
          lon: result.data.coord.lon,
          weatherData: result.data,
        });
      })
      .catch((error) => {
       // console.log(error);
      });
    });
    })
  };
/////////////////////
searchHandler = () => {
  console.log("STATE");
console.log(this.state);
  const { city, lat, lon } = this.state;

   this.setState({
   // lat: "",
   // lon: "",
    //city: "",
    //isSearched: true,
    weatherData: null,
  });

  // City Name Search
  if (city !== "") {

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`
      )
      .then((result) => {
        this.setState({
          city: result.data.name,
          lat: result.data.coord.lat,
          lon: result.data.coord.lon,
          weatherData: result.data,
        }, () => {
          this.addDataToRecent();
        });
      })
      .catch((error) => {
       // console.log(error);
      });

  }

  // Latitude & Longitude Search
  else if (lat !== "" && lon !== "") {

    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`
      )
      .then((result) => {
        this.setState({
          city: result.data.name,
           lat: result.data.coord.lat,
           lon: result.data.coord.lon,
           weatherData: result.data,
        }, () =>{
           this.addDataToRecent();
        });
      })
      .catch((error) => {
       // console.log(error);
      });

  }

  // Nothing Entered
  else {
    alert("Please Enter City Name or Latitude & Longitude");
  }
};

addDataToRecent = () => {
      //console.log(this.state);
  let recent = this.state.recent;
  recent.push({
    lat: this.state.lat,
    lon: this.state.lon,
    city: this.state.city,
  });
  this.setState({ recent }, () =>{
     window.localStorage.setItem('recent', JSON.stringify(this.state.recent));
  });
};

componentDidMount(){
  const data = window.localStorage.getItem("recent");
  let recent = data === null ? [] : JSON.parse(data);
  this.setState({ recent});
}
  /////////////////// 
 locationHandler = () => {
  this.setState({
    lat: "",
    lon: "",
    city: "",
    isSearched: true,
    weatherData: null,
  });
  if (navigator.geolocation) {

    navigator.geolocation.getCurrentPosition((res) => {
      const latitude = res.coords.latitude;
      const longitude = res.coords.longitude;
      setTimeout(() =>{
        this.setState({
          lat: latitude,
          lon: longitude,
        });
             axios
         .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${import.meta.env.VITE_OPENWEATHER_API_KEY}`
      )
      .then((result) => {
        this.setState({
          city: result.data.name,
          weatherData: result.data,
        }, () => {
          this.addDataToRecent();
        });
      })
      .catch((error) => {
       // console.log(error);
      });
    }, 500); 
  },
    (error) => {
   // console.log(error);
    }
  );
}else {
   // console.log("Location not supported");
  }
};
  
  render() {
    return (
      <div className='container-fluid pt-4' style={{height: "500px"}}>
         <div className="row mx-0">
         <div className="col-md-2 d-flex pe-2 ps-0">
            <Recent recent={this.state.recent} research={this.researchHandler}/>
        </div>
        <div className="col-md-10">
        <Search lat={this.state.lat} lon={this.state.lon}
         city={this.state.city} weatherData={this.state.weatherData}
         change={this.changeHandler} getLocation={this.locationHandler}
         search={this.searchHandler}  />
        <div className="mt-3">
           <Result isSearched={this.state.isSearched}
            weatherData={this.state.weatherData} />
        </div>
        </div>
        </div>
      </div>
    )
  }
}

export default Weather;

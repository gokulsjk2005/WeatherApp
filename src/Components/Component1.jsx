//Weather App Main Component Page

//importing all assets
import "../Stylesheets/style.css";
import searchBtn from "../Assets/search.png";
import weatherForecast from "../Assets/weather-forecast-icon.webp";
import rain from "../Assets/rain.png";
import mist from "../Assets/mist.png";
import clear from "../Assets/clear.png";
import clouds from "../Assets/clouds.png";
import drizzle from "../Assets/drizzle.png";
import snow from "../Assets/snow.png";
import wind from "../Assets/wind.png";
import humidity from "../Assets/humidity.png";
import { useEffect, useRef, useState } from "react";

const Component1 = () => {

    //function to display weather and error messages
    const showWeather = () => {

        let landingPage = document.getElementById("landingPage");
        let weatherPage = document.getElementById("weatherPage");
        let emptyError = document.getElementById("error1");
        let invalidError = document.getElementById("error2");

        //Empty search error
        if(inputRef.current.value===''){
            emptyError.style.display="block";
            landingPage.style.marginTop=".7rem";
            invalidError.style.display="none";
            return;
        }
    
        //displaying weather page
        else{
            landingPage.style.display = "none";
            weatherPage.style.display = "block";
            emptyError.style.display="none";
            invalidError.style.display="none";
        }
    
        //calling useeffect function
        searchWeather(inputRef.current.value);

    }

    //useRef for input
    const inputRef = useRef();

    //useState for setting weather data
    const [weatherData, setWeatherData] = useState(false);

    //setting weather icon images for icon codes
    const weatherIcons = {
        "01d": clear,
        "01n": clear,
        "02d": clouds,
        "02n": clouds,
        "03d": clouds,
        "03n": clouds,
        "04d": drizzle,
        "04d": drizzle,
        "09d": rain,
        "09n": rain,
        "10d": rain,
        "10n": rain,
        "13d": snow,
        "13n": snow,
        "50d": mist,
        "50n": mist
    };

    //function for fetching weather data from the console using openweathermap api
    const searchWeather = async (city) => {

        //elements to display invalid error
        let landingPage = document.getElementById("landingPage");
        let weatherPage = document.getElementById("weatherPage");
        let emptyError = document.getElementById("error1");
        let invalidError = document.getElementById("error2");

        try {
            //api integration
            const apiId = "c05df79435742b7df55a4639abce26a2";
            const url = `https://api.openweathermap.org/data/2.5/weather?&units=metric&q=${city}&units=metric&appid=${apiId}`;

            //fetching weather data
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);
            const icon = weatherIcons[data.weather[0].icon] || clear;

            //setting weather data using useState setWeatherData function
            setWeatherData({
                humidity: data.main.humidity,
                wind: data.wind.speed,
                temparature: Math.floor(data.main.temp),
                location: data.name,
                icon: icon,
            });
        } 

        catch (error) {

            //displaying invalid city error 
            landingPage.style.display = "block";
            weatherPage.style.display = "none";
            invalidError.style.display="block";
            landingPage.style.marginTop=".7rem";
            emptyError.style.display="none";

            //setting weatherData to default
            setWeatherData(false);

            //displaying error message in console
            console.error("Error in fetching weather data");
        }
    };

    //useEffect for performing searchWeather function
    useEffect(() => {
        if(inputRef.current.value!=''){
            searchWeather();
        }
    }, []);
    

    return (

        // UI HTML Code 
        <div className="container">
            <div className="weatherApp">

                {/* searchbar and search button */}
                <div className="search">
                    <input ref={inputRef} type="text" placeholder="Enter the city name " id="searchInput" autoComplete="off"/>
                    <button id="searchButton" onClick={showWeather}>
                        <img src={searchBtn} id="searchImg" />
                    </button>
                </div>

                {/* error messages */}
                <div className="error">
                    <p id="error1">Enter a City Name</p>
                    <p id="error2">Invalid City Name</p>
                </div>

                {/* landing page image and text */}
                <div id="landingPage" className="landingPage">
                    <img src={weatherForecast} id="weatherImg" />
                    <h1 id="h1">Weather</h1>
                    <h2 id="h2">Forecasts</h2>
                </div>

                {/* weather displaying page */}
                <div id="weatherPage" className="weather">

                    {/* weather icon temparature and city name */}
                    <img src={weatherData.icon} id="weatherIcon" />
                    <h1 className="temp">{weatherData.temparature}°c</h1>
                    <h1 className="city" id="city">{weatherData.location}</h1>

                    {/* humidity and wind speed */}
                    <div className="details">
                        <div className="col" id="humidityCol">
                            <img src={humidity} id="humidityImg" />
                            <div>
                                <p className="humidity" id="humidity1">{weatherData.humidity}%</p>
                                <p id="humidity2">Humidity</p>
                            </div>
                        </div>
                        <div className="col" id="windCol">
                            <img src={wind} id="windImg" />
                            <div>
                                <p className="wind" id="wind1">{weatherData.wind} km/h</p>
                                <p id="wind2">Wind Speed</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>

    );
};

export default Component1;

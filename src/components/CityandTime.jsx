import React, { useEffect, useState } from "react";
import sun from "../assets/sun.png";
import Clock from "./Clock";
import sunrise from "../assets/sunrise.png";
import sunset from "../assets/sunset.png";
import humidity from "../assets/humidity.png";
import windspeed from "../assets/weather.png";
import pressure from "../assets/water.png";
import UV from "../assets/uv-protection.png";
import Forecast from "./Forecast";
import toast from "react-hot-toast";
import axios from "axios";

export default function CityandTime({ cityName, lon, lat, setLon, setLat }) {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [UvData, setUvData] = useState(null);

  const fetchData = async () => {
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      const encodedCity = encodeURIComponent(cityName);
      let url;
      if (encodedCity) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&&appid=${apiKey}`;
      } else if (lat && lon) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&&appid=${apiKey}`;
      } else {
        toast.error("City not found or missing coordinates");
      }

      const currentWeather = await axios.get(url);

      setWeatherData(currentWeather.data);

      const { coord } = currentWeather.data;

      setLat(coord.lat);
      setLon(coord.lon);

      const forecast = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&units=metric&&appid=${apiKey}`
      );
      setForecastData(forecast.data);

      const uv = await axios.get(
        `https://api.openweathermap.org/data/2.5/uvi?lat=${coord.lat}&lon=${coord.lon}&appid=${apiKey}`
      );
      setUvData(uv.data.value);
    } catch (error) {
      console.log(error.message);
    }
  };
  useEffect(() => {
    if (!cityName || !lon || !lat) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { longitude, latitude } = pos.coords;
          setLat(latitude);
          setLon(longitude);
          fetchData(longitude, latitude);
        },
        (error) => {
          console.log("Geolocation error:", error);
          toast.error("Location access denied. please enter a valid city");
        }
      );
    } else {
      fetchData(lon, lat);
    }
  }, [cityName, lon, lat]);

  if (!weatherData || !forecastData) {
    return (
      <div className="flex items-center justify-center text-2xl md:text-6xl text-white font-bold">
        Loading...
      </div>
    );
  }

  const { main, weather, sys, wind } = weatherData;
  const { list } = forecastData;

  const weatherIcon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <>
      <div className="flex flex-col xl:flex-row gap-4">
        {/* left section City and Time */}
        <div className="flex flex-col w-full xl:w-1/3 justify-between items-center h-auto md:h-72 bg-gray-700  p-4 shadow-lg shadow-gray-800 rounded-lg text-white">
          <h1 className="text-2xl md:text-3xl font-bold bg-gray-700">
            {cityName || weatherData.name}
          </h1>
          <img src={weatherIcon} alt="Weather" className="w-15 select-none" />
          <Clock />
        </div>
        {/* right section: weather Details */}
        <div className="flex-grow flex flex-col md:flex-row items-center justify-around md:items-stretch gap-4 h-auto md:h-72 bg-gray-700 shadow-lg shadow-gray-800 rounded-b-lg text-white p-4 ">
          {/* temperature and sunset and sunrise */}
          <div className="flex flex-col items-center justify-between xl:justify-center gap-6 md:gap-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              {main.temp}&#8451;
            </h1>
            <p className="text-center  ">
              Feels like:{" "}
              <span className="text-lg md:text-md ml-2 font-bold">
                {main.feels_like}&#8451;
              </span>
            </p>
            <div className="flex md:flex-row xl:flex-col items-center gap-4">
              <div className="flex  items-center gap-2">
                <img
                  src={sunrise}
                  alt="sunrise"
                  className="h-8 md:h-10 select-none"
                />
                <div className="items-center">
                  <h6>Sunrise</h6>
                  <p>{new Date(sys.sunrise * 1000).toLocaleTimeString()}</p>
                </div>
              </div>
            </div>
            <div className="flex md:flex-row xl:flex-col items-center gap-4">
              <div className="flex  items-center gap-2">
                <img
                  src={sunset}
                  alt="sunset"
                  className="h-8 md:h-10 select-none"
                />
                <div className="items-center">
                  <h6>sunset</h6>
                  <p>{new Date(sys.sunset * 1000).toLocaleTimeString()} </p>
                </div>
              </div>
            </div>
          </div>
          {/* main weather details */}
          <div className="flex flex-col justify-center items-center">
            <img
              src={weatherIcon}
              alt="sun"
              className="w-36 h-36 md:w-52 md:h-52 select-none"
            />
            <p className="font-bold text-xl md:text-3xl">
              {[weather[0].description]}
            </p>
          </div>
          {/* adding humidity, windspeed and pressure*/}
          <div className="md:grid md:grid-cols-2 flex felx-row justify-between gap-4 md:p-4">
            <div className="flex flex-col items-center gap-2">
              <img
                src={humidity}
                alt="humidity"
                className="h-8 md:h-10 select-none"
              />
              <p>{main.humidity}%</p>
              <h6>Humidity</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img
                src={windspeed}
                alt="windspeed"
                className="h-8 md:h-10 select-none"
              />
              <p>{wind.speed} m/s</p>
              <h6>WindSpeed</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img
                src={pressure}
                alt="pressure"
                className="h-8 md:h-10 select-none"
              />
              <p>{main.pressure} hPa</p>
              <h6>Pressure</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img src={UV} alt="UV" className="h-8 md:h-10 select-none" />
              <p>{UvData !== null ? UvData : "N/A"}</p>
              <h6>UV</h6>
            </div>
          </div>
        </div>
      </div>
      <Forecast forecast={list} />
    </>
  );
}

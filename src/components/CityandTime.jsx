import React from "react";
import sun from "../assets/sun.png";
import Clock from "./Clock";
import sunrise from "../assets/sunrise.png";
import sunset from "../assets/sunset.png";
import humidity from "../assets/humidity.png";
import windspeed from "../assets/weather.png";
import pressure from "../assets/water.png";
import UV from "../assets/uv-protection.png";
import Forecast from "./Forecast";

export default function CityandTime() {
  return (
    <>
      <div className="flex flex-col xl:flex-row gap-4">
        {/* left section City and Time */}
        <div className="flex flex-col w-full xl:w-1/3 justify-between items-center h-auto md:h-72 bg-gray-700 p-4 shadow-lg shadow-gray-800 rounded-lg text-white">
          <h1 className="text-2xl md:text-3xl font-bold bg-gray-700">
            Gurdaspur
          </h1>
          <img src={sun} alt="Weather" className="w-15 select-none" />
          <Clock />
        </div>
        {/* right section: weather Details */}
        <div className="flex-grow flex flex-col md:flex-row items-center justify-around md:items-stretch gap-4 h-auto md:h-72 bg-gray-700 shadow-lg shadow-gray-800 rounded-b-lg text-white p-4 ">
          {/* temperature and sunset and sunrise */}
          <div className="flex flex-col items-center justify-between xl:justify-center gap-6 md:gap-4">
            <h1 className="text-5xl md:text-7xl font-bold">25&#8451;</h1>
            <p className="text-center  ">
              Feels like:{" "}
              <span className="text-lg md:text-md ml-2 font-bold">
                25&#8451;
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
                  <p>6:30 AM</p>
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
                  <p>7:02 PM</p>
                </div>
              </div>
            </div>
          </div>
          {/* main weather details */}
          <div className="flex flex-col justify-center items-center">
            <img
              src={sun}
              alt="sun"
              className="w-36 h-36 md:w-52 md:h-52 select-none"
            />
            <p className="font-bold text-xl md:text-3xl">Sunny</p>
          </div>
          {/* adding humidity, windspeed and pressure*/}
          <div className="md:grid md:grid-cols-2 flex felx-row justify-between gap-4 md:p-4">
            <div className="flex flex-col items-center gap-2">
              <img
                src={humidity}
                alt="humidity"
                className="h-8 md:h-10 select-none"
              />
              <p>76%</p>
              <h6>Humidity</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img
                src={windspeed}
                alt="windspeed"
                className="h-8 md:h-10 select-none"
              />
              <p>2.7 km/h</p>
              <h6>WindSpeed</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img
                src={pressure}
                alt="pressure"
                className="h-8 md:h-10 select-none"
              />
              <p>1100 hPa</p>
              <h6>Pressure</h6>
            </div>
            <div className="flex flex-col items-center gap-2">
              <img src={UV} alt="UV" className="h-8 md:h-10 select-none" />
              <p>8</p>
              <h6>UV</h6>
            </div>
          </div>
        </div>
      </div>
      <Forecast />
    </>
  );
}

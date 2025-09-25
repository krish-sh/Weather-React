import React from "react";
import sun from "../assets/sun.png";
import {
  TiWeatherCloudy,
  TiWeatherSunny,
  TiWeatherWindyCloudy,
  TiWeatherPartlySunny,
  TiWeatherNight,
} from "react-icons/ti";

export default function Forecast() {
  const forecast = [
    {
      temperature: "28℃",
      day: "Friday",
      date: "25 Sep",
      icon: <TiWeatherPartlySunny size={28} />,
    },
    {
      temperature: "30℃",
      day: "Saturday",
      date: "26 Sep",
      icon: <TiWeatherSunny size={28} />,
    },
    {
      temperature: "27℃",
      day: "Sunday",
      date: "27 Sep",
      icon: <TiWeatherWindyCloudy size={28} />,
    },
    {
      temperature: "24℃",
      day: "Monday",
      date: "28 Sep",
      icon: <TiWeatherCloudy size={28} />,
    },
    {
      temperature: "32℃",
      day: "Tuesday",
      date: "29 Sep",
      icon: <TiWeatherSunny size={28} />,
    },
  ];

  const hourly = [
    {
      time: "8:00 PM",
      icon: <TiWeatherPartlySunny size={34} />,
      degree: "25℃",
      windSpeed: "10km/hr",
    },
    {
      time: "9:00 PM",
      icon: <TiWeatherNight size={34} />,
      degree: "24℃",
      windSpeed: "12km/hr",
    },
    {
      time: "10:00 PM",
      icon: <TiWeatherNight size={34} />,
      degree: "23℃",
      windSpeed: "8km/hr",
    },
    {
      time: "11:00 PM",
      icon: <TiWeatherNight size={34} />,
      degree: "22℃",
      windSpeed: "9km/hr",
    },
    {
      time: "12:00 AM",
      icon: <TiWeatherNight size={34} />,
      degree: "20℃",
      windSpeed: "11km/hr",
    },
    {
      time: "1:00 AM",
      icon: <TiWeatherNight size={34} />,
      degree: "17℃",
      windSpeed: "13km/hr",
    },
  ];

  return (
    <div className="flex">
      <div className="w-full xl:w-96 h-96 p-4 bg-gray-700 shadow-xl shadow-gray-800 m-4 mt-10 rounded-lg text-white">
        <h2>5 Days Forecast:</h2>
        {forecast.map((cast, index) => (
          <div
            key={index}
            className="flex flex-row items-center justify-between p-2"
          >
            <p>{cast.icon}</p>
            <p className="font-bold items-center">{cast.temperature}</p>
            <p className="font-bold">
              {cast.day}, {cast.date}
            </p>
          </div>
        ))}
      </div>
      <div className="flex-grow h-auto p-4 bg-gray-700 rounded-lg shadow-xl shadow-gray-800 m-4 mt-10 lg-block text-white">
        <h1 className="flex items-center justify-center text-2xl font-bold mb-4 ">
          Hourly Forecast
        </h1>
        <div className="flex items-center justify-around gap-4 mt-14 h-54">
          {hourly.map((hourlycast, index) => (
            <div key={index} className="flex items-center gap-5 flex-col ">
              <p className="text-small font-medium">{hourlycast.time}</p>
              <p>{hourlycast.icon}</p>
              <p>{hourlycast.degree}</p>
              <p>{hourlycast.windSpeed}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

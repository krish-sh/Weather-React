import React from "react";
import sun from "../assets/sun.png";
import {
  TiWeatherCloudy,
  TiWeatherSunny,
  TiWeatherWindyCloudy,
  TiWeatherPartlySunny,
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
    </div>
  );
}

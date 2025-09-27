import React from "react";
import sun from "../assets/sun.png";
import {
  TiWeatherCloudy,
  TiWeatherSunny,
  TiWeatherWindyCloudy,
  TiWeatherPartlySunny,
  TiWeatherNight,
} from "react-icons/ti";

export default function Forecast({ forecast }) {
  const dailyForecast = forecast
    .reduce((acc, item) => {
      const date = new Date(item.dt * 1000).toLocaleDateString();
      if (!acc.find((f) => f.date === date)) {
        acc.push({
          temperature: `${item.main.temp}°C`,
          day: new Date(item.dt * 1000).toLocaleDateString("en-EN", {
            weekday: "short",
          }),
          date: date,
          icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
        });
      }
      return acc;
    }, [])
    .slice(0, 5);

  const hourlyForecast = forecast.slice(0, 5).map((item) => ({
    time: new Date(item.dt * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
    degree: `${item.main.temp}°C`,
    wind: `${item.wind.speed}`,
  }));
  // const forecast = [
  //   {
  //     temperature: "28℃",
  //     day: "Friday",
  //     date: "25 Sep",
  //     icon: <TiWeatherPartlySunny size={28} />,
  //   },
  //   {
  //     temperature: "30℃",
  //     day: "Saturday",
  //     date: "26 Sep",
  //     icon: <TiWeatherSunny size={28} />,
  //   },
  //   {
  //     temperature: "27℃",
  //     day: "Sunday",
  //     date: "27 Sep",
  //     icon: <TiWeatherWindyCloudy size={28} />,
  //   },
  //   {
  //     temperature: "24℃",
  //     day: "Monday",
  //     date: "28 Sep",
  //     icon: <TiWeatherCloudy size={28} />,
  //   },
  //   {
  //     temperature: "32℃",
  //     day: "Tuesday",
  //     date: "29 Sep",
  //     icon: <TiWeatherSunny size={28} />,
  //   },
  // ];

  // const hourly = [
  //   {
  //     time: "8:00 PM",
  //     icon: <TiWeatherPartlySunny size={34} />,
  //     degree: "25℃",
  //     windSpeed: "10km/hr",
  //   },
  //   {
  //     time: "9:00 PM",
  //     icon: <TiWeatherNight size={34} />,
  //     degree: "24℃",
  //     windSpeed: "12km/hr",
  //   },
  //   {
  //     time: "10:00 PM",
  //     icon: <TiWeatherNight size={34} />,
  //     degree: "23℃",
  //     windSpeed: "8km/hr",
  //   },
  //   {
  //     time: "11:00 PM",
  //     icon: <TiWeatherNight size={34} />,
  //     degree: "22℃",
  //     windSpeed: "9km/hr",
  //   },
  //   {
  //     time: "12:00 AM",
  //     icon: <TiWeatherNight size={34} />,
  //     degree: "20℃",
  //     windSpeed: "11km/hr",
  //   },
  //   {
  //     time: "1:00 AM",
  //     icon: <TiWeatherNight size={34} />,
  //     degree: "17℃",
  //     windSpeed: "13km/hr",
  //   },
  // ];

  return (
    // making five day forecast
    <div className="flex">
      <div className="w-full xl:w-96 h-1/2 p-4 gap-3 bg-gray-700 shadow-xl shadow-gray-800 m-4 mt-10 rounded-lg text-white">
        <h2 className="flex items-center justify-center text-2xl font-bold">
          5 Days Forecast:
        </h2>
        {dailyForecast.map((cast, index) => (
          <div
            key={index}
            className="flex flex-row items-center justify-between p-2"
          >
            <img src={cast.icon} alt="icon" className="select-none w-16 h-16" />
            <p className="font-bold items-center">{cast.temperature}</p>
            <p className="font-bold">
              {cast.day}, {cast.date}
            </p>
          </div>
        ))}
      </div>
      {/* making hourly forecast */}
      <div className="flex-grow h-auto p-4 bg-gray-700 rounded-lg shadow-xl shadow-gray-800 m-4 mt-10 lg-block text-white">
        <h1 className="flex items-center justify-center text-2xl font-bold mb-4 ">
          Hourly Forecast
        </h1>
        <div className="flex items-center justify-around gap-4 mt-14 h-54">
          {hourlyForecast.map((hourlycast, index) => (
            <div key={index} className="flex items-center gap-5 flex-col ">
              <p className="text-small font-medium">{hourlycast.time}</p>
              <img
                src={hourlycast.icon}
                alt="hourCastIcon"
                className="w-16 h-16 select-none"
              />
              <p>{hourlycast.degree}</p>
              <p>{hourlycast.wind}m/s</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

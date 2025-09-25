import React from "react";
import sun from "../assets/sun.png";
import Clock from "./Clock";

export default function CityandTime() {
  return (
    <div className="flex flex-col xl:flex-row gap-4">
      {/* left section City and Time */}
      <div className="flex flex-col w-full xl:w-1/3 justify-between items-center h-auto md:h-72 bg-gray-700 p-4 shadow-2xl shadow-black rounded-lg text-white">
        <h1 className="text-2xl md:text-3xl font-bold bg-gray-700">
          Gurdaspur
        </h1>
        <img src={sun} alt="Weather" className="w-15 select-none" />
        <Clock />
      </div>
    </div>
  );
}

import React, { useState } from "react";
import weather1 from "../assets/weather1.png";
import search from "../assets/search.png";
import map from "../assets/map.png";
import toast from "react-hot-toast";

function SearchBar({ onCitysearch, onLocationFetch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchQuery = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery) {
      onCitysearch(searchQuery);
      setSearchQuery('')
    }
  };

  const handleCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { longitude, latitude } = pos.coords;
        onLocationFetch(latitude, longitude);
        setSearchQuery('')
      });
    }
    (error) => {
      console.log(error);
      toast.error("Geolocation is not supported");
    };
  };
  return (
    <div className="m-4">
      <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
        <img
          src={weather1}
          alt="logo"
          className="w-80 h-30 object-cover  select-none"
        />

        <form
          onSubmit={handleSearchSubmit}
          className="bg-white relative flex items-center w-full max-w-md  shadow-md "
        >
          <img
            src={search}
            alt="search"
            className="absolute w-4 h-4 left-3 select-none text-gray-600 "
          />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchQuery}
            placeholder="Search.."
            className="w-full border-none py-2 pl-10 pr-4 text-sm text-gray-700 placeholder:gray-400 rounded-lg outline-none"
          />
          <button type="submit" className="text-white bg-blue-500 px-5 py-2">
            Search
          </button>
        </form>
        {/* current location */}
        <div
          onClick={handleCurrentLocation}
          className="flex items-center bg-green-600 gap-3  px-4 text-lg font-medium text-white rounded cursor-pointer"
        >
          <img src={map} alt="location" className="w-10 p-1" />
          <p>Current location</p>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;

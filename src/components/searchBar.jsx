import React from "react";
import weather1 from "../assets/weather1.png";
import search from "../assets/search.png";

function SearchBar() {
  return (
    <div className="m-4">
      <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
        <img
          src={weather1}
          alt="logo"
          className="w-80 h-30 object-cover  select-none"
        />

        <form className="bg-white relative flex items-center w-full max-w-md rounded-lg shadow-md ">
          <img
            src={search}
            alt="search"
            className="absolute w-4 h-4 left-3 select-none text-gray-600 "
          />
          <input
            type="text"
            placeholder="Search.."
            className="w-full border-none py-2 pl-10 pr-4 text-sm text-gray-700 placeholder:gray-400 rounded-lg outline-none"
          />
          <button className="text-white bg-gray-400 px-5 py-2">Search</button>
        </form>
      </div>
      2
    </div>
  );
}

export default SearchBar;

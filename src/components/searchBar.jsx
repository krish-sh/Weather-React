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

        <form className="relative flex items-center justify-between w-full max-w-md  rounded-lg  ">
          <img
            src={search}
            alt="search"
            className="absolute left-3 w-4 h-4 text-gray-400 select-none"
          />
          <input
            type="text"
            placeholder="Search.."
            className="w-full py-2 pl-10 pr-4 text-sm bg-white text-gray-800 placeholder:text-gray-600 border-none rounded-lg outline-none"
          />
          <button className="text-white bg-gray-400 px-5 py-2  ">Search</button>
        </form>
      </div>
    </div>
  );
}

export default SearchBar;

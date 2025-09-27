import React, { useState } from "react";
import SearchBar from "./components/searchBar.jsx";
import CityandTime from "./components/CityandTime.jsx";
import Forecast from "./components/Forecast.jsx";
import hottoast from "react-hot-toast";

function App() {
  const [cityName, setCityName] = useState("");
  const [lon, setLon] = useState(null);
  const [lat, setLat] = useState(null);

  const handleCitySearch = (city) => {
    setCityName(city);
    setLat(null);
    setLon(null);
  };

  const handleLocationFetch = (longitude, latitude) => {
    setLat(latitude);
    setLon(longitude);
    setCityName("");
  };

  return (
    <div className="container mx-auto">
      <div className="w-full h-full">
        <SearchBar
          onCitysearch={handleCitySearch}
          onLocationFetch={handleLocationFetch}
        />
      </div>
      <div>
        <CityandTime
          cityName={cityName}
          lon={lon}
          lat={lat}
          setLat={setLat}
          setLon={setLon}
        />
      </div>
    </div>
  );
}

export default App;

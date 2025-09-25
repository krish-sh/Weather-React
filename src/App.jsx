import React from "react";
import SearchBar from "./components/searchBar.jsx";
import CityandTime from "./components/CityandTime.jsx";
import Forecast from "./components/Forecast.jsx";
function App() {
  return (
    <div className="container mx-auto">
      <SearchBar />
      <CityandTime />
    </div>
  );
}

export default App;

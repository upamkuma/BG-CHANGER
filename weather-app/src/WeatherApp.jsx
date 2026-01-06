import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
  const [weather, setWeather] = useState(null);

  return (
    <div>
      <SearchBox updateWeather={setWeather} />
      {weather && <InfoBox info={weather} />}
    </div>
  );
}

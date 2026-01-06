import { useState } from "react";
import "./SearchBox.css";

const API_KEY = "d6d7d87616e6a7c976abaafda8829442";

export default function SearchBox({ updateWeather }) {
  const [city, setCity] = useState("");

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&units=metric&appid=${API_KEY}`
      );

      if (!res.ok) {
        alert("City not found");
        return;
      }

      const data = await res.json();

      const result = {
        city: data.name,
        temp: data.main.temp,
        humidity: data.main.humidity,
        minTemp: data.main.temp_min,
        maxTemp: data.main.temp_max,
        feelsLike: data.main.feels_like,
        weather: data.weather[0].description,
      };

      updateWeather(result);
      setCity("");
    } catch (error) {
      alert("Something went wrong");
      console.error(error);
    }
  };

  return (
    <div className="search-box">
      <input
        type="text"
        placeholder="City Name *"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>SEARCH</button>
    </div>
  );
}

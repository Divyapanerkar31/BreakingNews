import React, { useEffect, useState } from "react";
import "../css/leftpanel.css";

const WEATHER_API_KEY = "cd42104f125bcd9c90cd293e32cf98bf";
const NEWS_API_KEY = "5c0179d25ee0439e9f50155665883261";

const LeftPanel = () => {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const fetchWeatherByCity = async (cityName) => {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${WEATHER_API_KEY}`
      );
      const data = await res.json();
      if (data.cod === 200) {
        setWeather(data);
        setError(null);
      } else {
        setError("City not found ❌");
        setWeather(null);
      }
    } catch (err) {
      console.error("Weather fetch error", err);
      setError("Error fetching weather ⚠️");
    }
  };

  useEffect(() => {
    fetchWeatherByCity(city);
  }, []);

  const handleCitySubmit = (e) => {
    e.preventDefault();
    fetchWeatherByCity(city);
  };

  return (
    <div className="left-panel">
      <h3 className="title">🌤️ Weather Updates</h3>

      <form onSubmit={handleCitySubmit} className="search-box">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="inp"
        />
        <button type="submit" className="btn">
          Go
        </button>
      </form>

      {weather ? (
        <div className="weather-card fade-in">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="temp">{weather.main.temp} °C</p>
          <p>🌥 {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
        </div>
      ) : (
        <p className="error">{error || "Loading..."}</p>
      )}
    </div>
  );
};

export default LeftPanel;

import React, { useState, useEffect } from 'react'

const api = {
  key: '3960f2b3f1678e7965d29f5ab1fd91c4',
  base: 'https://api.openweathermap.org/data/2.5/'
}


function App() {
  const [query, setQuery] = useState('')
  const [weather, setWeather] = useState({})

  const fetchWeather = (city: string) => {
    fetch(`${api.base}weather?q=${city}&units=metric&APPID=${api.key}`)
      .then(res => res.json())
      .then(result => {
        setWeather(result);
        setQuery('');
      });
  };

  // Use it for the initial load
  useEffect(() => {
    fetchWeather('vancouver');
  }, []);

  // Use it for the search
  const search = (evt: React.KeyboardEvent) => {
    if (evt.key === "Enter") {
      fetchWeather(query);
    }
  };

  const dateBuilder = (d: Date) => {
    let months = [
      'January', 'February', 'March', 'April', 'May', 'June', 'July',
      'August', 'September', 'October', 'November', 'December'
    ]
    let days = [
      'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
    ]

    let day = days[d.getDay()]
    let date = d.getDate()
    let month = months[d.getMonth()]
    let year = d.getFullYear()

    return `${day}, ${month} ${date}, ${year}`
  }

let weatherClass: string = "app"; // Default background
const time = new Date().getHours(); // Get the current hour (0-23)

if (typeof weather.main !== "undefined") {
  const temp = weather.main.temp;
  const isDay = time > 6 && time < 18;

  if (temp > 22) {
    weatherClass = isDay ? "app hotday" : "app hotnight";
  } else if (temp < 10) {
    weatherClass = isDay ? "app coldday" : "app coldnight";
  } else {
    // It's a "chill" temperature!
    weatherClass = "app afternoon";
  }
} else {
  // If the API hasn't loaded yet or failed
  weatherClass = "app";
}

  return (
    <div className={weatherClass}>
      <main>
        <div className='search-box'>
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
            onChange={e => setQuery(e.target.value)}
            value={query}
            onKeyPress={search}
          />
        </div>

        {(typeof weather.main != "undefined") ? (
        <div>
          <div className="location-box">
            <div className="location">{weather.name}, {weather.sys.country}</div>
            <div className="date">{dateBuilder(new Date())}</div>
          </div>

          <div className="weather-box">
            <div className="temp">
              {Math.round(weather.main.temp)}°C
            </div>
            <div className="weather">{weather.weather[0].main}</div>
          </div>
        </div>
        ) : (
          <div>
            <div className="location-box">
              <div className="date">{dateBuilder(new Date())}</div>
            </div>
            <div className="weather-box">
              <div className="temp">
                No Results
              </div>
              <div className="weather">Please enter a valid City name.</div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

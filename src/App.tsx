import React, { useState } from 'react'

const api = {
  key: '3960f2b3f1678e7965d29f5ab1fd91c4',
  base: 'https://api.openweathermap.org/data/2.5/'
}

function App() {
  const [count, setCount] = useState(0)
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

  return (
    <div className="app">
      <main>
        <div className='search-box'>
          <input
            type="text"
            className="search-bar"
            placeholder="Search..."
          />
        </div>

        <div className="location-box">
          <div className="location">Vancouver, Canada</div>
          <div className="date">{dateBuilder(new Date())}</div>
        </div>

        <div className="weather-box">
          <div className="temp">11°C</div>
          <div className="weather">Sunny with clouds</div>
        </div>
      </main>
    </div>
  )
}

export default App

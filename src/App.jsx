import { useState } from "react"
import ax from 'axios'

function App() {

  const [da, setData] = useState({})
  const [location, setLocation] = useState('')
  const [load, setLoad] = useState(false)


    const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&units=metric&appid=${apiKey}`;

  const searchLocation = async (e) => {
    if (e.key === 'Enter') {
      setLoad(true)
      const response = await ax.get(url)
      setData(response.data)
      setLoad(false)
      console.log(response.data)
      setLocation('')
    }
  }

  return (
    <>
      <div className="app">
        <div className="search">
          <input
            value={location}
            onChange={e => setLocation(e.target.value)}
            onKeyDown={searchLocation}
            placeholder='Enter Location'
            type="text" />
        </div>
        {load && <p style={{ "textAlign": "center" }}>Loading...</p>}

        <div className="container">
          <div className="top">
            <div className="location">
              {da.name && <p>{da.name}</p>}
            </div>
            <div className="temp">
              {da.main && <h1>{da.main.temp.toFixed()} <sup>&deg;</sup> </h1>}
            </div>
            <div className="description">
              {da.weather && <p>{da.weather[0].description}</p>}
            </div>
          </div>

          <div className="bottom">
            <div className="feels">
              {da.main && <p>{da.main.feels_like.toFixed()}</p>}
              <p>Feels Like</p>
            </div>
            <div className="humidity">
              {da.main && <p>{da.main.humidity}</p>}
              <p>Humidity</p>
            </div>
            <div className="wind">
              {da.wind && <p className='bold'>{da.wind.speed} KPH</p>}
              <p>Wind Speed</p>
            </div>

          </div>


        </div>


      </div>

    </>
  )
}

export default App

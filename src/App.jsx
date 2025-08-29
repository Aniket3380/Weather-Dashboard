import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const[city,setCity]=useState("")
  const[weather,setWeather]=useState(null)
  const[forecast,setForecast]=useState([])

  const fetchweather=async()=>{
    if(!city) return;
try{
  const geoRes=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)


const geoData=await geoRes.json()
if(!geoData.results || geoData.results.length===0 ){
  alert("city not found")
  return;
}

const{latitude,longitude,name,country}=geoData.results[0]

const weatherResult=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`)
  const weatherData=await weatherResult.json();
  setWeather({...weatherData.current_weather,name,country})
  setForecast(weatherData.daily)
  setCity("")
 
  }
  catch(err)
  {
    console.log(err)
  }
   
}

  return (
<div className='min-h-screen flex flex-col items-center justify-start bg-gradient-to-r from-blue-400 to-purple-500 text-white p-6'>
<h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 text-center'>🌦 Weather Dashboard</h1>
<div className='flex space-x-3 mb-6'>
<input type="text"
 placeholder='please enter a city'
  className='px-4 py-2 rounded-lg text-gray-900 focus:outline-none '
  value={city}
  onChange={(e)=>setCity(e.target.value)}
  />

  <button className='bg-white text-blue-500 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200' onClick={fetchweather}>
    Search
  </button>
</div>
{ weather && 
<div className='bg-white text-gray-500 p-6 rounded-2xl shadow-lg w-80 text-center mb-8'>
<h2 className='text-2xl font-bold mb-2'>{weather.name},{weather.country}</h2>
<p className='text-lg capitalize'>Temp:{weather.temperature}°C</p>
<p className='text-sm'>Wind:{weather.windspeed} km/h</p>
<p className='text-sm'>Time:{weather.time}</p>
</div>
}

{
  forecast.time && (
    <div className='grid grid-cols-1 md:grid-cols-7 gap-4'>
      {
        forecast.time.map((day,idx)=>(
           <div key={day} className='bg-white text-gray-800 p-4 rounded-xl shadow text-center'>
               <h4 className='font-bold'>{
                
                new Date(day).toLocaleDateString("en-US",{
                  weekday:'short'
                })
                }</h4>

                <p className='text-lg font-semibold'>
                  {forecast.temperature_2m_max[idx]}° /{" "}
                  {forecast.temperature_2m_min[idx]}°
                </p>
                <p className='text-sm'>code :{forecast.weathercode[idx]}</p>
            </div>
        ))
      }
      </div>
    
  )
}
</div>




  )

}

export default App

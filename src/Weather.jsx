import React, {useState} from "react"

function Weather(){
    const [weather, setWeather] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [city, setCity] = useState("")
    const apikey = `3b9f7a0f1a4ffda297e664dfee53b536`

    const fetchWeather = (e) => {
        e.preventDefault()
        if (!city) return
        setLoading(true)
        setError("")
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`)
        .then(response => {
            if(!response.ok){
                throw new Error("Failed to get weather data")
            }
            return response.json()
        })
        .then((data) => {
            setWeather(data)
            setLoading(false)
        })
        .catch((err) => {
            setError(err.message)
            setLoading(false)
            setWeather(null)
        })
    }

    return(
        <>
        <h1>Weather Report</h1>
        <form onSubmit={fetchWeather} style={{ marginBottom: "20px" }}>
            <input 
                type="text" 
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city name..."
                style={{ padding: "5px", marginRight: "10px" }}
            />
            <button type="submit" style={{ padding: "5px 10px" }}>Get Weather</button>
        </form>
        {loading && <p>Loading Weather...</p>}
        {error && <p>Error: {error}</p>}
        {weather && !loading && (
            <div key={weather.id}>
                <h2>City: {weather.name}</h2>
                <p>Temperature: {weather.main.temp}</p>  
            </div>
        )}
        </>
    )
}
export default Weather
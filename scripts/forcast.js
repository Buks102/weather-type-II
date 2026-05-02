
const getCity = async (city) => {
    const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);
    const data = await res.json()
    
    if (!data.results || data.results.length === 0) {
        return null  
    }
    return data.results[0]

}

// const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,relative_humidity_2m_max,windspeed_10m_max,precipitation_sum,weathercode&hourly=temperature_2m,weathercode&timezone=auto`;

const getWeather = async (lat, lon) => {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,relative_humidity_2m_max,windspeed_10m_max,precipitation_sum,weathercode&hourly=temperature_2m,weathercode&timezone=auto`)
    const data = await res.json()
    return data
}   

// getCity('lagos')
// .then(data => {
//    return getWeather(data.latitude, data.longitude)
// }).then(data => {
//     console.log(data)
// }).catch(err => {
//     console.log(err)
// })

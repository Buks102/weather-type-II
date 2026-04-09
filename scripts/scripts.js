const cityForm = document.querySelector("form")

const updateUI = (data) => {
    const{citydet, weather} = data
}


const updateCity = async (city) => {
    const citydet = await getCity(city)
    console.log(citydet)
    const weather = await getWeather(citydet.latitude, citydet.longitude)
    console.log(weather)
    return{citydet, weather}
}


cityForm.addEventListener("submit", e => {
    e.preventDefault()
    const city = cityForm.querySelector('#searchs').value.trim()
    cityForm.reset()

    updateCity(city)
    .then(data => updateUI(data))
    .catch(error => console.log(error))
})
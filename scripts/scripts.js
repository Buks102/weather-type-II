const cityForm = document.querySelector("form")
const content = document.querySelector(".display-content")
const unitdisplay = document.querySelector(".unit-display")
const forcast = document.querySelector(".forcast-display")
const pick = document.querySelector(".pick")
const hourlys = document.querySelector(".hourlys")
const unit = document.querySelector(".units")
const unitoption = document.querySelector(".unit-options")
const weekdayss = document.querySelector(".weekdays")
const input = document.querySelector("#searchs");
const suggestions = document.querySelector(".suggetions")
const loader = document.querySelector(".loading")
const mainContent = document.querySelector(".main-content")
const hours = document.querySelector(".hours")
const unitt = document.querySelectorAll(".uni p:nth-of-type(2)")
const display = document.querySelector(".big-display")
const errorbox = document.querySelector(".notfound")
const retry = document.querySelector(".retry")
const head = document.querySelector(".headline")
const retrybox = document.querySelector(".rtbox")


let searchhistory = JSON.parse(localStorage.getItem("history")) || []

const unitStates = {
    temp: "C",
    wind: "kmh",
    precip: "mm"
}

let isImperial = false


// conversion functions
function toF (c){
    return (c * 9/5) + 32
}

function toMPH (kmh){
    return kmh * 0.621371
}

function toInches (mm){
    return mm / 25.4
}
document.querySelector(".option").addEventListener("click" , () => {
    isImperial = !isImperial

    unitStates.temp = isImperial ? "F" : "C"
    unitStates.wind = isImperial ? "mph" : "kmh"
    unitStates.precip = isImperial ? "in" : "mm"
      

    document.querySelectorAll(".options").forEach(opt => {
        const optionss = opt.querySelectorAll(".choose p");
        optionss.forEach(op => {
            op.classList.remove("active")
            if (
            (isImperial && op.textContent.includes("Fahrenheit")) ||
            (!isImperial && op.textContent.includes("Celsius")) ||
            (isImperial && op.textContent.includes("mph")) ||
            (!isImperial && op.textContent.includes("km/h")) ||
            (isImperial && op.textContent.includes("Inches")) ||
            (!isImperial && op.textContent.includes("Millimeters"))
            ) {
            op.classList.add("active");
           }

        })


    });

  


    updateUI(currentdata)
})

let currentdata = null

// setup unit toggle
function unitToggle (optionindex, statekey, checkvalue, unitA, unitB){

    const options = document.querySelectorAll(".options")[optionindex].querySelectorAll(".choose p")
    options.forEach(el => {
        el.addEventListener("click", () => {
            options.forEach(p => {
                p.classList.remove("active")
            })

            el.classList.add("active")

            unitStates[statekey] = el.textContent.includes(checkvalue) ? unitA : unitB

            updateUI(currentdata)
        })
    })
}


unitToggle(0, "temp", "F", "F", "C")

unitToggle(1, "wind", "mph", "mph", "kmh")

unitToggle(2, "precip", "(in)", "in", "mm")









unit.addEventListener("click", ()=> {
    unitoption.classList.toggle("hidden")
    
})


function renderhourly (weather, dayIndex){
    const start = dayIndex * 24
    const end = start + 24

    const times = weather.hourly.time.slice(start, end)
    const temps = weather.hourly.temperature_2m.slice(start, end)
    const codes = weather.hourly.weathercode.slice(start, end)

    hourlys.innerHTML = "";
     
    times.forEach((time, i) => {
        const formatedtime = formathour(time)
        const icon = getIconcode(codes[i])

        hourlys.innerHTML += `
            <div class="hours">
                <div class="time">
                    <img class="iconimg" src="./assets/images/${icon}"/>
                    <p>${formatedtime}</p>
                </div>
                <div class="deegs">
                    <p>${temps[i]}°</p>
                </div>
            </div>
        `;
    })


}



function formathour(timestring){
   const date = new Date(timestring)

   let hours = date.getHours()
   const ampm = hours >= 12 ? "PM" : "AM" ;

   hours = hours % 12 || 12
   return hours + ampm
}

function getIconcode (code){
    if(code === 0) return "icon-sunny.webp"

    if (code === 1 || code === 2) return "icon-partly-cloudy.webp";

    if (code === 3) return "icon-overcast.webp";

    if (code >= 45 && code <= 48) return "icon-fog.webp";

    if (code >= 51 && code <= 67) return "icon-drizzle.webp";

    if (code >= 71 && code <= 77) return "icon-snow.webp";

    if (code >= 80 && code <= 82) return "icon-rain.webp";

    if (code >= 95) return "icon-storm.webp";

    return "default.webp";

}
pick.addEventListener("click", ()=> {
    weekdayss.classList.toggle("hidden")
})


const updateUI = (data) => {
    const{citydet, weather} = data
    const tempmax = weather.daily.temperature_2m_max
    const tempmin = weather.daily.temperature_2m_min
    const daily = weather.daily.time[0]
    const dailycodes = weather.daily.weathercode
    const picked = new Date(daily).toLocaleDateString("en-US", {
        weekday: "long"
    })
    const daysss = weather.daily.time
    const daynames = daysss.map(date => {
        return  new Date(date).toLocaleDateString("en-US", {
            weekday: "short"
        })
    })
    const dayname = daysss.map(date => {
        return  new Date(date).toLocaleDateString("en-US", {
            weekday: "long"
        })
    })

    weekdayss.innerHTML = ""

    dayname.forEach((day, i) => {
        weekdayss.innerHTML += `<div class="dayss">${day}</div>`
    })

    console.log(daynames)
    const formatday = new Date(daily).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric"

    })

    const currentindex = weather.hourly.time.findIndex(t => {
      return t === weather.current_weather.time.slice(0, 13) + ":00"
    })

    // const times = weather.hourly.time.slice(currentindex, currentindex + 12)
    // const temps = weather.hourly.temperature_2m.slice(currentindex, currentindex + 12)
    // const codes = weather.hourly.weathercode.slice(currentindex, currentindex + 12)
    const currentwed = weather.current_weather.weathercode
    const currenticon = getIconcode(currentwed)
    


    content.innerHTML = `
        <div class="description">
            <div class="locate">
            <h4>${citydet.name},</h4>
            <h3>${citydet.country}</h3>
            </div>
            <div class="date">${formatday} </div>
        </div>
        <div class="graphics">
            <img class="mainimg" src="./assets/images/${currenticon}"/>  
            <h2>${weather.current_weather.temperature}<span>&deg</span></h2>
        </div>
    `
    const feels = weather.daily.apparent_temperature_max[0]
    const wind = weather.daily.windspeed_10m_max[0]
    const precip = weather.daily.precipitation_sum[0]
    const humidity = weather.daily.relative_humidity_2m_max[0]

    // applying conversions
    const displayTemp = unitStates.temp === "C" ? feels : toF(feels)
    const displayWind = unitStates.wind === "kmh" ? wind : toMPH(wind)
    const displayprecip = unitStates.precip === "mm"? precip : toInches(precip)


    unitdisplay.innerHTML = `
        <section class="uni feels">
        <p>feels like</p>
        <p> ${displayTemp.toFixed(1)}<span>${unitStates.temp}&deg</span></p>
        </section>
        <section class="uni humidity">
        <p> humidity </p>
        <p>${humidity} <span>%</span> </p>
        </section>
        <section class="uni wind">
        <p>wind</p>
        <p> ${displayWind.toFixed(1)} <span>${unitStates.wind}</span></p>
        </section>
        <section class="uni precip">
        <p>Precipitation</p>
        <p> ${displayprecip.toFixed(1)} <span>${unitStates.precip}</span></p>
        </section>
    
    `

    forcast.innerHTML = ""
    daynames.forEach((day, i) => {
        const icon = getIconcode(dailycodes[i])
        forcast.innerHTML += `
            <div class="days">
                <p>${day}</p>
                <img class="iconimg" src="./assets/images/${icon}"/>
                <div class="degs">
                    <p>${tempmax[i]}<span>&deg</span></p>
                    <p>${tempmin[i]}<span>&deg</span></p>
                </div>
            </div>
        `;
    });


    pick.innerHTML=`
      <p> ${picked} </p>
    `


    renderhourly(weather, 0);

    const dayels = document.querySelectorAll(".dayss")

    dayels.forEach((dayel, i) => {
        dayel.addEventListener("click", () => {

            dayels.forEach(el => el.classList.remove("active"));

            dayel.classList.add("active");


            renderhourly(weather, i)

            const selecteddate = new Date(daysss[i]).toLocaleDateString("en-US", {weekday: "long"})
            pick.innerHTML= `<p> ${selecteddate} </p>`

            weekdayss.classList.add("hidden");

        })
    })

    display.style.backgroundImage = "url('./assets/images/bg-today-large.svg')"
    loader.classList.add("hidden")  

    content.style.visibility = "visible"
    unitdisplay.style.visibility = "visible"
    forcast.style.visibility = "visible"


    // unitdisplay.innerHTML = ""
    // forcast.innerHTML = ""
    // hourlys.innerHTML = ""

}


const updateCity = async (city) => {
    const citydet = await getCity(city)
    // console.log(citydet)

    if (!citydet) {
        return {error: "notfound"}
    }

    const weather = await getWeather(citydet.latitude, citydet.longitude)
    console.log(weather)
    return{citydet, weather}
}

function showsuggestions (historylist, apilist = []){
    // suggestions.innerHTML = ""

    // list.forEach(city => {
    //     suggestions.innerHTML += `<p class="item"> ${city} </p>`   
    // })
    // suggestions.classList.remove("hidden") 
    
    // modified
    suggestions.innerHTML = ""
    // history
    if(historylist.length > 0){
        suggestions.innerHTML +=  `<p class="label">Recent</p>`
        historylist.forEach(city => {
            suggestions.innerHTML += `<p class="item history">${city}</p>`
        })
    }

    // api results
    if(apilist.length > 0){
        suggestions.innerHTML += `<p class="label">Suggestions</p>`
        apilist.forEach(city => {
            suggestions.innerHTML += `<p class="item api">${city}</p>`
        })
    }
    suggestions.classList.toggle("hidden") 

}

suggestions.addEventListener("click", e => {
    if(e.target.classList.contains("item")){
        const city = e.target.textContent.trim()
        input.value = city
        suggestions.classList.add("hidden");
        errorbox.classList.add("hidden") 
        retry.classList.add("hidden")     

        
        resetUI()

        loader.classList.remove("hidden")
        mainContent.classList.add("hidden")   
        // retry.classList.add("hidden")

        updateCity(city)
        .then(data => {
            if (data.error === "notfound") {
                loader.classList.add("hidden")
                errorbox.classList.remove("hidden")   
                mainContent.classList.add("hidden")
                return
            }
            currentdata = data
            updateUI(data)
        }).catch(error => {
            console.log(error)
            retry.classList.remove("hidden") 
            cityForm.classList.add("hidden") 
            head.classList.add("hidden")      
            // loader.classList.add("hidden")
            // errorbox.classList.remove("hidden")   

        })


    }


})

input.addEventListener("focus", () => {
    if(searchhistory.length > 0){
        showsuggestions(searchhistory)
    }
})

input.addEventListener("input", async () => {
    const value = input.value.toLowerCase()

    const filtered = searchhistory.filter(city => 
        city.toLowerCase().includes(value)
    )
    
    // api part
    let apiresult = []
    if(value.length > 2){
      const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=5`);
      const data = await res.json()

      if(data.results){
        apiresult = data.results.map(c => c.name)
      }
    }


    if(value === "" && searchhistory.length === 0){
        suggestions.classList.add("hidden")
        return
    }

    showsuggestions(filtered, apiresult)
})

function resetUI(){

    pick.innerHTML = ""

    display.style.backgroundImage = ""

    
    content.innerHTML = ""

    // reset unit values
    document.querySelectorAll(".uni p:nth-of-type(2)").forEach(el => {
        el.textContent = "_"
    })

    // reset forecast (keep boxes)
    document.querySelectorAll(".forcast-display .days").forEach(day => {
        day.querySelectorAll("p").forEach(p => p.textContent = "")
        const img = day.querySelector("img")
        if(img) img.remove()
    })

    // reset hourly (keep boxes)
    document.querySelectorAll(".hourlys .hours").forEach(hour => {
        hour.querySelectorAll("p").forEach(p => p.textContent = "")
        const img = hour.querySelector("img")
        if(img) img.remove()
    })

}

retrybox.addEventListener("click", () => {

    retry.classList.add("hidden")


    cityForm.classList.remove("hidden")
    head.classList.remove("hidden")


    const city = input.value.trim()
    if (!city) return



    errorbox.classList.add("hidden")

    mainContent.classList.remove("hidden")
    resetUI()
    loader.classList.remove("hidden")

 


    updateCity(city)
    .then(data => {

        if (data.error === "notfound") {
            loader.classList.add("hidden")
            errorbox.classList.remove("hidden")
            mainContent.classList.add("hidden")
            return
        }

        currentdata = data
        updateUI(data)
    })
    .catch(err => {
     
        loader.classList.add("hidden")
        // retry.classList.remove("hidden")
        mainContent.classList.add("hidden")

    })


})




cityForm.addEventListener("submit", e => {
    e.preventDefault()
    suggestions.classList.add("hidden")

    errorbox.classList.add("hidden")   
    retry.classList.add("hidden")   

   
    const city = cityForm.querySelector('#searchs').value.trim()


    if(!city) return

    mainContent.classList.remove("hidden")
    loader.classList.remove("hidden")
    resetUI()
 

    if(!searchhistory.includes(city)){
       searchhistory.push(city)

       localStorage.setItem("history", JSON.stringify(searchhistory));
    }

    updateCity(city)
    .then(data => {
        if (data.error === "notfound") {
            loader.classList.add("hidden")
            errorbox.classList.remove("hidden")   
            mainContent.classList.add("hidden")
            return
        }

        currentdata = data
        updateUI(data)
    }) .catch(error => {
        console.log(error)
        loader.classList.add("hidden")
        retry.classList.remove("hidden") 
        cityForm.classList.add("hidden") 
        head.classList.add("hidden")  
        mainContent.classList.add("hidden") 
    })

    cityForm.reset()


})
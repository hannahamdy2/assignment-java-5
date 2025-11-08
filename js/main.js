

let today = document.querySelector('.today')
let tomorow = document.querySelector('.tomorow')
let after = document.querySelector('.after')


getWeather()

let searchInput = document.querySelector('input')
searchInput.addEventListener('input', () => {
    getWeather()
})
//get weather
async function getLocation() {
    try {
        let response = await fetch(`https://api.ipgeolocation.io/v2/ipgeo?apiKey=0b669edc9b5b473abade611abfb713f8`)
        let data = await response.json()
        let location = data.location.city
        return location

    } catch (error) {
        console.log(error);

    }
}
// get weather
async function getWeather() {
    let location = await getLocation()
    if (searchInput.value.trim() !== '') {
        location = searchInput.value
    }

    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=92d69e35122a402383a144322250811&q=${location}&days=3&aqi=no&alerts=no`)
        let data = await response.json()
        console.log(data);
        displayToday(data)
        otherDays(data, 1)
        otherDays(data, 2)
    } catch (error) {
        console.log(error);
    }
}
// display today
function displayToday(data) {
    // data style
    let dateApi = data.current.last_updated
    let myDate = new Date(dateApi)
    let todayName = myDate.toLocaleString("en-us", { weekday: "long" })
    let month = myDate.toLocaleString("en-us", { month: "long" })
    let day = myDate.getDate()

    // body
    let city = data.location.name
    let temp = data.current.temp_c
    let img = data.current.condition.icon
    let imgUrl = `https:${img}`
    let text = data.current.condition.text

    // info
    let humidity = data.current.humidity
    let wind_kph = data.current.wind_kph
    let wind_dir = data.current.wind_dir

    // content today
    const content = `<div class="today-header d-flex justify-content-between">
                                <div class="day">${todayName}</div>
                                <div class=" date"><div class="date">${day} ${month}</div></div>
                            </div>
                            <div class="today-content">
                                <div class="location">${city}</div>
                                <div class="degree">
                                    <div class="num">${temp}<sup>o</sup>C</div>

                                    <div class="today-icon">
                                       <img src="${imgUrl}" alt="">
                                    </div>
                                </div>
                                <div class="custom">${text}</div>
                                <span><img src="./images/icon-umberella.png" alt="">${humidity}</span>
                                <span><img src="./images/icon-wind.png" alt="">${wind_kph}</span>
                                <span><img src="./images/icon-compass.png" alt="">${wind_dir}</span>
                            </div>
                        </div>`

    today.innerHTML = content;

}

// other days 
function otherDays(data, daynum) {
    let forecast = data.forecast.forecastday[daynum]
    // date style
    let apiDate = forecast.date
    let myDate = new Date(apiDate)
    let today = myDate.toLocaleString("en-us", { weekday: "long" })

    // body
    let img = forecast.day.condition.icon
    let imgUrl = `https:${img}`
    let max = forecast.day.maxtemp_c
    let min = forecast.day.mintemp_c
    let text = forecast.day.condition.text

    // content
    const content = ` <div class="tomorow-header ">
                                <div class="day">${today}</div>
                            </div>
                            <div class="tomorow-content">
                                <div class="tomorow-icon">
                                    <img src="${imgUrl}" alt="" width="90">
                                </div>
                                <div class="degree">
                                    <div class="num">${max}<sup>o</sup>C</div>
                                    <div class="numm">${min}<sup>o</sup></div>
                                </div>
                                <div class="custom">${text}</div>
                            </div> `


    if (daynum === 1) {
        tomorow.innerHTML = content;
    } else if (daynum === 2) {
        after.innerHTML = content;
    } else {
        console.log('no data');

    }



}
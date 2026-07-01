document.body.style.background =
"linear-gradient(to bottom,#050009,#631c8a)";

const cityInput=document.getElementById("cityInput");
const searchBtn=document.getElementById("searchBtn");

const loading=document.getElementById("loading");
const message=document.getElementById("message");
const container=document.getElementById("container");
const forecast=document.getElementById("forecastDetails");

const city=document.getElementById("city");
const weather=document.getElementById("weather");
const temperature=document.getElementById("temperature");
const humidity=document.getElementById("humidityPercent");
const pressure=document.getElementById("atmosphericPressure");
const wind=document.getElementById("windSpeed");

const mainIcon=document.getElementById("MainWeatherIcon");

const date1=document.getElementById("date1");
const date2=document.getElementById("date2");
const date3=document.getElementById("date3");
const date4=document.getElementById("date4");
const date5=document.getElementById("date5");

const day1=document.getElementById("day1");
const day2=document.getElementById("day2");
const day3=document.getElementById("day3");
const day4=document.getElementById("day4");
const day5=document.getElementById("day5");

const fc1=document.getElementById("fc1");
const fc2=document.getElementById("fc2");
const fc3=document.getElementById("fc3");
const fc4=document.getElementById("fc4");
const fc5=document.getElementById("fc5");
const weatherIcons={
    Clear:"clear.png",
    Clouds:"cloudy 2.png",
    Rain:"rainy 2.png",
    Drizzle:"drizzle 2.png",
    Thunderstorm:"thunderstorm 2.png",
    Snow:"snow 2.png",
    Mist:"mist final.png",
    Haze:"mist final.png",
    Smoke:"mist final.png",
    Fog:"mist final.png"
};
const backgrounds={
    Clear:"linear-gradient(to bottom,#1d75d8,#87CEEB)",
    Clouds:"linear-gradient(to bottom,#4b5d67,#8e9eab)",
    Rain:"linear-gradient(to bottom,#283048,#859398)",
    Drizzle:"linear-gradient(to bottom,#3f4c6b,#606c88)",
    Thunderstorm:"linear-gradient(to bottom,#0f2027,#203a43,#2c5364)",
    Snow:"linear-gradient(to bottom,#9ebdca,#dde8f0)",
    Mist:"linear-gradient(to bottom,#6b7280,#bfc9ca)",
    Haze:"linear-gradient(to bottom,#6b7280,#bfc9ca)",
    Smoke:"linear-gradient(to bottom,#6b7280,#bfc9ca)",
    Fog:"linear-gradient(to bottom,#6b7280,#bfc9ca)"
};
function getIcon(type){
    return weatherIcons[type] || "sunny day.png";
}
function setBackground(type){
    document.body.style.background=
    backgrounds[type] ||
    "linear-gradient(to bottom,#050009,#631c8a)";
}
searchBtn.addEventListener("click",searchWeather);
cityInput.addEventListener("keydown",function(e){
    if(e.key==="Enter"){
        searchWeather();
    }
});
async function searchWeather(){
    const cityName=cityInput.value.trim();
    if(cityName===""){
        message.style.display="block";
        message.textContent="Please enter a city name.";
        container.classList.add("hidden");
        loading.style.display="none";
        return;
    }
    loading.style.display="block";
    message.style.display="none";
    container.classList.add("hidden");
    try{
        const response=await fetch("https://weather-api-3fw1.onrender.com/weather",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                city:cityName
            })
        });
        const data=await response.json();
        loading.style.display="none";
        if(data.city_error){
            container.classList.add("hidden");
            message.style.display="block";
            message.textContent="City Not Found";
            resetWeather();
            return;
        }
        message.style.display="none";
        container.classList.remove("hidden");
        updateCurrentWeather(data);
        if(data.forecast_error){
            forecast.style.display="none";
            message.style.display="block";
            message.textContent="Can't Fetch Forecast";
            return;
        }
        updateForecast(data.forecast);
    }
    catch(error){
        loading.style.display="none";
        container.classList.add("hidden");
        message.style.display="block";
        message.textContent=
        "Unable to connect to the server.";
        console.log(error);
        resetWeather();
    }
}
function updateCurrentWeather(data){
    city.textContent=data.name;
    weather.textContent=data.weather;
    temperature.textContent=data.temperature+" °C";
    humidity.textContent=data.humidity+" %";
    pressure.textContent=data.atmPressure+" hPa";
    wind.textContent=(data.windSpeed*3.6).toFixed(1)+" km/h";
    mainIcon.src=getIcon(data.weather);
    setBackground(data.weather);
}
function updateForecast(list){
    const dates=[date1,date2,date3,date4,date5];
    const days=[day1,day2,day3,day4,day5];
    const icons=[fc1,fc2,fc3,fc4,fc5];
    for(let i=0;i<list.length;i++){
        dates[i].textContent=list[i].date;
        days[i].textContent=list[i].day;
        icons[i].src=getIcon(list[i].weather);
    }
    forecast.style.display="flex";
}
window.onload=function(){
    container.classList.add("hidden");
    loading.style.display="none";
    message.style.display="none";
};
cityInput.value="";
cityInput.focus();
cityInput.addEventListener("input",function(){
    if(cityInput.value.trim()!==""){
        message.style.display="none";
    }
});
function resetForecast(){
    const dates=[date1,date2,date3,date4,date5];
    const days=[day1,day2,day3,day4,day5];
    const icons=[fc1,fc2,fc3,fc4,fc5];
    for(let i=0;i<5;i++){
        dates[i].textContent="";
        days[i].textContent="";
        icons[i].src="sunny day.png";
    }
}
function resetWeather(){
    city.textContent="";
    weather.textContent="";
    temperature.textContent="-- °C";
    humidity.textContent="-- %";
    pressure.textContent="-- hPa";
    wind.textContent="-- km/h";
    mainIcon.src="sunny day.png";
    resetForecast();
}

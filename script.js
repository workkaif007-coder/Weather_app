const cities = [
{ name: "Delhi", lat: 28.61, lon: 77.20 },
{ name: "London", lat: 51.5074, lon: -0.1278 },
{ name: "Tokyo", lat: 35.6762, lon: 139.6503 }
];

const container = document.getElementById("weather-container");
const loading = document.getElementById("loading");
const errorBox = document.getElementById("error");

function weatherEmoji(code){

if(code === 0) return "☀️";
if(code <= 3) return "⛅";
if(code <= 48) return "🌫️";
if(code <= 67) return "🌧️";
if(code <= 77) return "❄️";
if(code <= 99) return "⛈️";

return "🌍";
}

function fetchWeather(city){

const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current_weather=true`;

return fetch(url)
.then(res => {
if(!res.ok){
throw new Error("Network error");
}
return res.json();
})
.then(data => {

return {
city: city.name,
temp: data.current_weather.temperature,
code: data.current_weather.weathercode
};

});

}

function createCard(data){

const card = document.createElement("div");
card.className = "card";

card.innerHTML = `
<div class="city">${data.city}</div>
<div class="emoji">${weatherEmoji(data.code)}</div>
<div class="temp">${data.temp}°C</div>
`;

container.appendChild(card);
}

async function loadWeather(){

try{

const promises = cities.map(city => fetchWeather(city));

const results = await Promise.all(promises);

loading.style.display = "none";

results.forEach(createCard);

}catch(err){

loading.style.display = "none";
errorBox.textContent = "Failed to load weather data.";

console.error(err);

}

}

loadWeather();
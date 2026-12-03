// Elements from HTML
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast () {
    const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
    console.log("Asking for: ", url);

    const response = await fetch (url);
    const data = await response.jason();
    console.log(data);
}

forecastBtn.addEventListener("click", getForecast);


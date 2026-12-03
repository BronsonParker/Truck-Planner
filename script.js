// Elements from HTML
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

async function getForecast () {

    try {
        const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
        console.log("Asking for: ", url);

        const response = await fetch(url);
        
        if(!response.ok) {
            statusText.textContent = `Couldn't get your forecast: (${response.status}). Give it a few seconds and try days 1 through 16.`
        }
        
        const data = await response.json();
        console.log(data);

        results.textContent = "";
        statusText.textContent = "Talking to our digital meteorologists. Please wait."

        for (let i = 0; i < data.daily.time.length; i++) {
        const row = document.createElement("li");
        row.className = "list-group-item"
        row.textContent = `Date: ${data.daily.time[i]} Temp High: ${data.daily.temperature_2m_max[i]}\u00b0F Precipitation: ${data.daily.precipitation_probability_max[i]}% Precipitation`;
        results.appendChild(row);
    }

    statusText.textContent = `${daysBox.value}-Day Forecast`;
    } catch (error) {
        statusText.textContent = "Something went wrong. Please check the console for more information.";
    }
}

forecastBtn.addEventListener("click", getForecast);




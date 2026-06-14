const API_KEY = "28972bc5c4a24206a39104404261406";

async function getWeather(city = "London") {
    const cityName =
        document.getElementById("cityInput").value.trim() || city;

    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${cityName}&aqi=yes`
        );

        const data = await response.json();

        console.log(data);

        if (data.error) {
            alert(data.error.message);
            return;
        }

        document.getElementById("city").textContent =
            data.location.name;

        document.getElementById("temp").textContent =
            `${data.current.temp_c}°C`;

        document.getElementById("condition").textContent =
            data.current.condition.text;

        document.getElementById("humidity").textContent =
            `${data.current.humidity}%`;

        document.getElementById("wind").textContent =
            `${data.current.wind_kph} km/h`;

    } catch (error) {
        console.error(error);
        alert("Failed to connect to Weather API");
    }
}

getWeather();
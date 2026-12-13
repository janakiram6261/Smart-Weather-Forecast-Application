
// ==========================================
// 1. WEATHER CONDITION FUNCTION
// ==========================================

function getWeatherCondition(code) {

    switch (Number(code)) {

        case 0:
            return "☀️ Clear Sky";

        case 1:
            return "🌤️ Mainly Clear";

        case 2:
            return "⛅ Partly Cloudy";

        case 3:
            return "☁️ Overcast";

        case 45:
        case 48:
            return "🌫️ Foggy";

        case 51:
        case 53:
        case 55:
        case 56:
        case 57:
        case 61:
        case 63:
        case 65:
        case 66:
        case 67:
        case 80:
        case 81:
        case 82:
            return "🌧️ Rainy";

        case 71:
        case 73:
        case 75:
        case 77:
        case 85:
        case 86:
            return "❄️ Snowy";

        case 95:
        case 96:
        case 99:
            return "⛈️ Thunderstorm";

        default:
            return "🌡️ Other Conditions";
    }
}


// ==========================================
// 2. DYNAMIC WEATHER BACKGROUND
// ==========================================

function setWeatherBackground(code) {

    const body = document.body;

    code = Number(code);

    if (code === 0) {

        // Clear Sky
        body.style.background =
            "linear-gradient(135deg, #f6d365, #fda085)";

    } else if (code === 1 || code === 2) {

        // Mainly Clear / Partly Cloudy
        body.style.background =
            "linear-gradient(135deg, #89f7fe, #66a6ff)";

    } else if (code === 3) {

        // Overcast
        body.style.background =
            "linear-gradient(135deg, #bdc3c7, #7f8c8d)";

    } else if (code >= 45 && code <= 48) {

        // Fog
        body.style.background =
            "linear-gradient(135deg, #d7d2cc, #a8a8a8)";

    } else if (
        (code >= 51 && code <= 67) ||
        (code >= 80 && code <= 82)
    ) {

        // Rain
        body.style.background =
            "linear-gradient(135deg, #4b79a1, #283e51)";

    } else if (
        (code >= 71 && code <= 77) ||
        code === 85 || code === 86
    ) {

        // Snow
        body.style.background =
            "linear-gradient(135deg, #83a4d4, #b6fbff)";

    } else if (code >= 95 && code <= 99) {

        // Thunderstorm
        body.style.background =
            "linear-gradient(135deg, #232526, #414345)";

    } else {

        // Default
        body.style.background =
            "linear-gradient(135deg, #89f7fe, #66a6ff)";
    }
}


// ==========================================
// 3. FORECAST DATE FUNCTION
// ==========================================

function formatDate(dateString, index) {

    if (index === 0) {
        return "Today";
    }

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short"
    });
}


// ==========================================
// 4. DISPLAY SEVEN-DAY FORECAST
// ==========================================

function displayForecast(daily) {

    let html = "";

    for (let i = 0; i < daily.time.length; i++) {

        const condition =
            getWeatherCondition(daily.weather_code[i]);

        const icon = condition.split(" ")[0];

        const description =
            condition.substring(condition.indexOf(" ") + 1);

        html += `
            <div class="forecast-card">

                <h3>${formatDate(daily.time[i], i)}</h3>

                <div class="forecast-icon">
                    ${icon}
                </div>

                <p>${description}</p>

                <p class="forecast-temp">
                    Max: ${daily.temperature_2m_max[i]} °C
                </p>

                <p class="forecast-temp">
                    Min: ${daily.temperature_2m_min[i]} °C
                </p>

            </div>
        `;
    }

    return html;
}


// ==========================================
// 5. MAIN WEATHER FUNCTION
// ==========================================

async function getWeather() {

    const cityInput = document.getElementById("city");

    const result = document.getElementById("result");

    const button = document.getElementById("weatherButton");

    const city = cityInput.value.trim();


    // Validate city
    if (city === "") {

        alert("Please enter city name");

        cityInput.focus();

        return;
    }


    // Loading message
    result.innerHTML =
        "<p>⏳ Fetching live weather...</p>";

    button.disabled = true;

    button.textContent = "Loading...";


    try {

        // Connect to Spring Boot backend
        const response = await fetch(
            "/api/weather?city=" + encodeURIComponent(city)
        );


        // Check API response
        if (!response.ok) {

            throw new Error(
                "City not found or server error"
            );
        }


        const data = await response.json();


        // Validate weather data
        if (
            !data.current ||
            !data.daily ||
            !Array.isArray(data.daily.time) ||
            !Array.isArray(data.daily.weather_code) ||
            !Array.isArray(data.daily.temperature_2m_max) ||
            !Array.isArray(data.daily.temperature_2m_min) ||
            data.daily.time.length === 0
        ) {

            throw new Error(
                "Weather data is incomplete"
            );
        }


        const current = data.current;


        // Change background according to current weather
        setWeatherBackground(current.weather_code);


        // Get current weather condition
        const condition =
            getWeatherCondition(current.weather_code);


        // ==================================
        // CURRENT WEATHER HTML
        // ==================================

        const currentHTML = `

            <h2>${data.city}, ${data.country}</h2>

            <div class="temperature">
                ${current.temperature_2m} °C
            </div>

            <div class="condition">
                ${condition}
            </div>

            <div class="weather-details">

                <div class="weather-card">

                    <p>Feels Like</p>

                    <h3>
                        ${current.apparent_temperature} °C
                    </h3>

                </div>


                <div class="weather-card">

                    <p>Humidity</p>

                    <h3>
                        ${current.relative_humidity_2m}%
                    </h3>

                </div>


                <div class="weather-card">

                    <p>Wind Speed</p>

                    <h3>
                        ${current.wind_speed_10m} km/h
                    </h3>

                </div>


                <div class="weather-card">

                    <p>Weather Code</p>

                    <h3>
                        ${current.weather_code}
                    </h3>

                </div>

            </div>

        `;


        // ==================================
        // SEVEN-DAY FORECAST HTML
        // ==================================

        const forecastHTML = `

            <h2 class="forecast-title">
                7-Day Weather Forecast
            </h2>

            <div class="forecast-container">
                ${displayForecast(data.daily)}
            </div>

        `;


        // ==================================
        // DISPLAY FINAL RESULT
        // ==================================

        result.innerHTML =
            currentHTML + forecastHTML;

    }


    catch (error) {

        console.error("Weather Error:", error);

        result.innerHTML = `

            <p class="error">
                ${error.message}
            </p>

            <p>
                Please check your city name and backend server.
            </p>

        `;
    }


    finally {

        button.disabled = false;

        button.textContent = "Get Weather";
    }

}


// ==========================================
// 6. AUTOMATIC CITY SUGGESTIONS
// ==========================================

const cityInput = document.getElementById("city");

const citySuggestions =
    document.getElementById("citySuggestions");

let citySearchTimer;


cityInput.addEventListener("input", function() {

    clearTimeout(citySearchTimer);

    const cityName = cityInput.value.trim();

    citySuggestions.innerHTML = "";


    // Start searching after 2 characters
    if (cityName.length < 2) {
        return;
    }


    // Wait 300 milliseconds before API request
    citySearchTimer = setTimeout(async function() {

        try {

            // Connect to Open-Meteo Geocoding API
            const response = await fetch(
                "https://geocoding-api.open-meteo.com/v1/search?name="
                + encodeURIComponent(cityName)
                + "&count=5&language=en&format=json"
            );


            if (!response.ok) {
                throw new Error("Unable to fetch city suggestions");
            }


            const data = await response.json();


            citySuggestions.innerHTML = "";


            // Display city suggestions
            if (data.results) {

                data.results.forEach(function(place) {

                    const option = document.createElement("option");

                    option.value = place.name;

                    option.label = [
                        place.admin1,
                        place.country
                    ].filter(Boolean).join(", ");

                    citySuggestions.appendChild(option);

                });

            }

        }

        catch (error) {

            console.error("City Suggestion Error:", error);

        }

    }, 300);

});


// ==========================================
// 7. ENTER KEY SEARCH
// ==========================================

document.getElementById("city").addEventListener(

    "keydown",

    function(event) {

        if (event.key === "Enter") {

            getWeather();

        }

    }

);

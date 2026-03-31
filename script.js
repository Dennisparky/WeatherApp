// API key is now loaded from config.js (which should be in .gitignore)
const apiKey = config.apiKey;

function getWeather() {
    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        showError("Please enter a city name!");
        return;
    }

    // Show loading state
    showLoading();

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error("City not found. Please check the spelling and try again.");
                } else {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
            }
            return response.json();
        })
        .then(data => {
            displayWeather(data);
        })
        .catch(error => {
            console.error("Error:", error);
            showError(error.message || "An error occurred while fetching weather data. Please try again.");
        });
}

function displayWeather(data) {
    hideLoading();
    hideError();

    const result = document.getElementById("weatherResult");
    const cityName = document.getElementById("cityName");
    const currentDate = document.getElementById("currentDate");
    const weatherIcon = document.getElementById("weatherIcon");
    const temperature = document.getElementById("temperature");
    const description = document.getElementById("description");
    const feelsLike = document.getElementById("feelsLike");
    const humidity = document.getElementById("humidity");
    const windSpeed = document.getElementById("windSpeed");
    const pressure = document.getElementById("pressure");
    const visibility = document.getElementById("visibility");

    if (data.cod !== 200) {
        showError(data.message || "Unknown error");
        return;
    }

    // Update location and date
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    currentDate.textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Update weather icon
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;

    // Update main weather info
    temperature.textContent = `${Math.round(data.main.temp)}°C`;
    description.textContent = data.weather[0].description;

    // Update details
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°C`;
    humidity.textContent = `${data.main.humidity}%`;
    windSpeed.textContent = `${data.wind.speed} m/s`;
    pressure.textContent = `${data.main.pressure} hPa`;
    visibility.textContent = data.visibility ? `${(data.visibility / 1000).toFixed(1)} km` : 'N/A';

    // Change background based on weather
    updateBackground(data.weather[0].main);

    // Show the weather result
    result.style.display = 'block';
}

function updateBackground(weatherMain) {
    const body = document.body;
    let gradient = '';

    switch (weatherMain.toLowerCase()) {
        case 'clear':
            gradient = 'linear-gradient(135deg, #87CEEB 0%, #FFD700 100%)'; // Sunny blue to yellow
            break;
        case 'clouds':
            gradient = 'linear-gradient(135deg, #B0C4DE 0%, #778899 100%)'; // Light cloud colors
            break;
        case 'rain':
        case 'drizzle':
            gradient = 'linear-gradient(135deg, #4682B4 0%, #2F4F4F 100%)'; // Rainy blues
            break;
        case 'thunderstorm':
            gradient = 'linear-gradient(135deg, #2F4F4F 0%, #000000 100%)'; // Dark stormy
            break;
        case 'snow':
            gradient = 'linear-gradient(135deg, #FFFFFF 0%, #B0C4DE 100%)'; // Snow white to light blue
            break;
        case 'mist':
        case 'fog':
            gradient = 'linear-gradient(135deg, #D3D3D3 0%, #A9A9A9 100%)'; // Misty grays
            break;
        default:
            gradient = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'; // Default gradient
    }

    body.style.background = gradient;
}

function showLoading() {
    document.getElementById("loading").style.display = "block";
    document.getElementById("weatherResult").style.display = "none";
    document.getElementById("errorMessage").style.display = "none";
}

function hideLoading() {
    document.getElementById("loading").style.display = "none";
}

function showError(message) {
    hideLoading();
    document.getElementById("weatherResult").style.display = "none";
    const errorMessage = document.getElementById("errorMessage");
    const errorText = document.getElementById("errorText");
    errorText.textContent = message;
    errorMessage.style.display = "block";
}

function hideError() {
    document.getElementById("errorMessage").style.display = "none";
}

// Allow pressing Enter to search
document.getElementById("cityInput").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// Get user's location on page load (optional)
function getLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

                fetch(url)
                    .then(response => response.json())
                    .then(data => {
                        document.getElementById("cityInput").value = data.name;
                        displayWeather(data);
                    })
                    .catch(error => {
                        console.log("Could not get location weather:", error);
                    });
            },
            error => {
                console.log("Geolocation error:", error);
            }
        );
    }
}

// Try to get location weather on load
window.addEventListener("load", () => {
    // Uncomment the next line if you want to auto-load weather for user's location
    // getLocationWeather();
});
# Weather App

A beautiful, responsive weather application that displays current weather conditions and forecasts.

## Features

- 🌤️ Real-time weather data
- 📍 Location-based weather
- 🎨 Dynamic backgrounds based on weather conditions
- 📱 Responsive design for all devices
- 🔍 Search by city name
- 📊 Detailed weather information (temperature, humidity, wind, pressure, visibility)

## Setup Instructions

### 1. Get an API Key

This app uses the OpenWeatherMap API. To get your own API key:

1. Go to [OpenWeatherMap](https://openweathermap.org/api)
2. Sign up for a free account
3. Go to your API keys section
4. Copy your API key

### 2. Configure the API Key

1. Open the `config.js` file
2. Replace the placeholder API key with your actual key:
   ```javascript
   const config = {
       apiKey: "YOUR_ACTUAL_API_KEY_HERE"
   };
   ```

### 3. Security Note

The `config.js` file is included in `.gitignore` to prevent your API key from being committed to version control. Never commit API keys to public repositories!

### 4. Run the App

Simply open `index.html` in your web browser, or serve it with a local server:

```bash
# Using Python
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

## Technologies Used

- HTML5
- CSS3 (with responsive design)
- JavaScript (ES6+)
- OpenWeatherMap API
- Font Awesome icons

## File Structure

```
weather_app/
├── index.html          # Main HTML file
├── style.css           # Styling and responsive design
├── script.js           # Weather logic and API calls
├── config.js           # API configuration (gitignored)
└── .gitignore          # Git ignore rules
```

## Contributing

Feel free to fork this project and add your own features!
import axios from 'axios';

// Free weather API - Open-Meteo (no API key required)
const fetchWeather = async (city) => {
  try {
    // First, get the coordinates for the city using geocoding
    const geoResponse = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json'
      }
    });

    // Check if city was found
    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      console.error(`Error: City "${city}" not found. Please check the city name and try again.`);
      process.exit(1);
    }

    const { latitude, longitude, name, country } = geoResponse.data.results[0];

    // Fetch weather data using the coordinates
    const weatherResponse = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: {
        latitude: latitude,
        longitude: longitude,
        current: 'temperature_2m,weather_code,is_day',
        temperature_unit: 'celsius'
      }
    });

    const current = weatherResponse.data.current;
    const temperature = current.temperature_2m;
    const weatherCode = current.weather_code;

    // Map weather codes to descriptions
    const weatherDescriptions = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Foggy with rime',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      77: 'Snow grains',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with slight hail',
      99: 'Thunderstorm with heavy hail'
    };

    const condition = weatherDescriptions[weatherCode] || 'Unknown';

    // Display the weather information
    console.log(`Weather in ${name}, ${country}: ${temperature}°C, ${condition}`);

  } catch (error) {
    if (error.response && error.response.status === 404) {
      console.error(`Error: City "${city}" not found. Please check the city name and try again.`);
    } else if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      console.error('Error: Unable to connect to the weather service. Please check your internet connection.');
    } else {
      console.error(`Error: Unable to fetch weather data. ${error.message}`);
    }
    process.exit(1);
  }
};

// Main execution
const city = process.argv[2];

if (!city) {
  console.error('Usage: node index.js "<city_name>"');
  console.error('Example: node index.js "London"');
  process.exit(1);
}

fetchWeather(city);

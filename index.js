import { getCoordinates, getWeatherData, getWeatherDescription } from './weatherService.js';
import { CONFIG } from './config.js';

/**
 * Main function to fetch and display weather information
 * @param {string} city - The city name to fetch weather for
 */
const fetchWeather = async (city) => {
  try {
    // Get city coordinates
    const geoData = await getCoordinates(city);
    const { latitude, longitude, name, country } = geoData;

    // Fetch weather data
    const weatherData = await getWeatherData(latitude, longitude);
    const temperature = weatherData.temperature_2m;
    const condition = getWeatherDescription(weatherData.weather_code);

    // Display the weather information
    console.log(`Weather in ${name}, ${country}: ${temperature}°C, ${condition}`);

  } catch (error) {
    // Handle specific error cases
    if (error.message.includes('City not found')) {
      console.error(CONFIG.ERRORS.CITY_NOT_FOUND.replace('{city}', process.argv[2]));
    } else if (error.code === 'ECONNREFUSED' || error.code === 'ENOTFOUND') {
      console.error(CONFIG.ERRORS.CONNECTION_ERROR);
    } else {
      console.error(CONFIG.ERRORS.GENERIC_ERROR.replace('{error}', error.message));
    }
    process.exit(1);
  }
};

// Main execution
const city = process.argv[2];

if (!city) {
  console.error(CONFIG.ERRORS.NO_CITY_PROVIDED);
  console.error('Example: node index.js "London"');
  process.exit(1);
}

fetchWeather(city);

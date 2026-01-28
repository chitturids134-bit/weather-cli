import axios from 'axios';
import { CONFIG } from './config.js';

/**
 * Fetches geocoding data for a city
 * @param {string} city - The city name to search for
 * @returns {Promise<Object>} - The geocoding result with coordinates
 */
export const getCoordinates = async (city) => {
  try {
    const response = await axios.get(CONFIG.GEO_API_URL, {
      params: {
        name: city,
        count: 1,
        language: 'en',
        format: 'json'
      }
    });

    if (!response.data.results || response.data.results.length === 0) {
      throw new Error(`City not found: ${city}`);
    }

    return response.data.results[0];
  } catch (error) {
    if (error.message.includes('City not found')) {
      throw error;
    }
    throw new Error(`Geocoding error: ${error.message}`);
  }
};

/**
 * Fetches weather data for given coordinates
 * @param {number} latitude - City latitude
 * @param {number} longitude - City longitude
 * @returns {Promise<Object>} - Current weather data
 */
export const getWeatherData = async (latitude, longitude) => {
  try {
    const response = await axios.get(CONFIG.WEATHER_API_URL, {
      params: {
        latitude: latitude,
        longitude: longitude,
        current: 'temperature_2m,weather_code,is_day',
        temperature_unit: CONFIG.TEMPERATURE_UNIT
      }
    });

    return response.data.current;
  } catch (error) {
    throw new Error(`Weather API error: ${error.message}`);
  }
};

/**
 * Gets weather description from weather code
 * @param {number} code - Weather code from API
 * @returns {string} - Human-readable weather description
 */
export const getWeatherDescription = (code) => {
  return CONFIG.WEATHER_CODES[code] || 'Unknown condition';
};

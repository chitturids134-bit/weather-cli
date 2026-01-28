// Configuration for the weather CLI app
export const CONFIG = {
  // API endpoints
  GEO_API_URL: 'https://geocoding-api.open-meteo.com/v1/search',
  WEATHER_API_URL: 'https://api.open-meteo.com/v1/forecast',
  
  // Default settings
  TEMPERATURE_UNIT: 'celsius',
  
  // Weather code mappings
  WEATHER_CODES: {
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
  },
  
  // Error messages
  ERRORS: {
    CITY_NOT_FOUND: 'Error: City "{city}" not found. Please check the city name and try again.',
    CONNECTION_ERROR: 'Error: Unable to connect to the weather service. Please check your internet connection.',
    NO_CITY_PROVIDED: 'Usage: node index.js "<city_name>"',
    GENERIC_ERROR: 'Error: Unable to fetch weather data. {error}'
  }
};

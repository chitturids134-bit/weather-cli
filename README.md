# Weather CLI Application

A command-line interface application that fetches and displays the current weather for any city in the world.

## Features

- ✨ Simple command-line interface
- 🌍 Works with any city worldwide
- 📡 Uses Open-Meteo (free, no API key required)
- ⚡ Fast asynchronous HTTP requests
- 🛡️ Comprehensive error handling
- 🎯 Clean and informative output

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-cli
```

2. Install dependencies:
```bash
npm install
```

## Usage

Run the weather app with a city name:

```bash
node index.js "London"
```

Expected output:
```
Weather in London, United Kingdom: 15°C, Clear sky
```

### Examples

```bash
node index.js "Tokyo"
node index.js "New York"
node index.js "Paris"
```

## Error Handling

The app gracefully handles several error scenarios:

- **Invalid city name**: Displays an error message if the city is not found
- **Missing arguments**: Shows usage instructions if no city name is provided
- **Network errors**: Handles connection issues gracefully
- **API errors**: Catches and reports any API-related issues

## How It Works

1. **Input Validation**: Checks if a city name is provided as a command-line argument
2. **Geocoding**: Uses Open-Meteo's geocoding API to find the city's coordinates
3. **Weather Fetch**: Retrieves current weather data using the coordinates
4. **Weather Code Mapping**: Converts weather codes to human-readable descriptions
5. **Output**: Displays city name, country, temperature, and weather condition

## Dependencies

- **axios**: HTTP client for making API requests

## API Reference

This project uses the [Open-Meteo API](https://open-meteo.com/), a free weather API that requires no authentication.

### Endpoints Used:
- **Geocoding**: `https://geocoding-api.open-meteo.com/v1/search`
- **Weather**: `https://api.open-meteo.com/v1/forecast`

## Development Workflow

This project was built using an AI-assisted workflow with GitHub Copilot:
1. Scaffolding and project structure
2. API research and selection
3. Function generation and optimization
4. Error handling implementation
5. Code review and refinement

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
